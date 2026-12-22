alter table leads
  add column if not exists gbraid text not null default '',
  add column if not exists wbraid text not null default '',
  add column if not exists fbclid text not null default '';
