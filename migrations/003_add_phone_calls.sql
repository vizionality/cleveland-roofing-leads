alter table leads
  add column if not exists phone_call jsonb;
