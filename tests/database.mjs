import { PGlite } from "@electric-sql/pglite";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const pg = new PGlite();
await pg.exec(`create role anon;create role authenticated;create role service_role bypassrls;
create schema auth;create schema storage;
create table auth.users(id uuid primary key);
create function auth.uid() returns uuid language sql as $$select nullif(current_setting('test.id',true),'')::uuid$$;
grant usage on schema auth to authenticated;
create table storage.buckets(id text,name text,public boolean,file_size_limit int,allowed_mime_types text[]);
create table storage.objects(bucket_id text);
alter table storage.objects enable row level security;`);
for (const f of ["migrations/20261215000000_core", "seed"])
  await pg.exec(readFileSync("supabase/" + f + ".sql", "utf8"));
const count = async (table) =>
  (await pg.query("select count(*) as n from " + table)).rows[0].n;
const uid = "10000000-0000-4000-8000-000000000001";
await pg.exec(`insert into auth.users values('${uid}');insert into profiles values('${uid}',true);
insert into content(kind,slug,title,published) values('pages','private','Private',false);
set role anon;`);
assert.equal(await count("content"), 49);
await assert.rejects(pg.query("select * from submissions"));
await assert.rejects(pg.query("select receive('{}','test')"));
await pg.exec("set role authenticated");
assert.equal(await count("submissions"), 0);
await assert.rejects(
  pg.exec(
    "insert into content(kind,slug,title) values('pages','private2','x')",
  ),
);
await pg.exec("set test.id='" + uid + "'");
assert.equal(await count("content"), 50);
const { id } = (
  await pg.query(
    "insert into content(kind,slug,title,booking,capacity,starts) values('events','future','Test','internal',3,now()+interval '1 day') returning id",
  )
).rows[0];
await pg.exec("set role service_role");
const book = (email, count) =>
  pg.query("select receive($1::jsonb,$2)", [
    JSON.stringify({
      email,
      subject: id,
      kind: "events",
      count,
      consent: true,
      name: "Tester",
      phone: "1234567890",
    }),
    "test",
  ]);
await book("one@example.org", 2);
await assert.rejects(book("ONE@example.org", 1));
await assert.rejects(book("two@example.org", 2));
await book("two@example.org", 1);
await assert.rejects(book("three@example.org", 1));
await pg.exec("set role authenticated");
assert.equal(await count("submissions"), 2);
await pg.exec("set test.id=''");
assert.equal(await count("submissions"), 0);
await pg.close();
console.log(
  "Migration, seed, policies, duplicate and capacity checks passed in PGlite",
);
