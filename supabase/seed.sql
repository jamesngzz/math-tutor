-- Dữ liệu giả CHỈ cho máy local (supabase db reset). Không bao giờ chạy lên production.
-- Giáo viên: chi@test.local / matkhau-local
-- Học sinh: TEST, link http://localhost:3000/s/test-token-local-0001 (TOKEN_PEPPER=local-pepper)

insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
  confirmation_token, recovery_token, email_change_token_new, email_change
) values (
  '00000000-0000-0000-0000-000000000000', '0000000a-0000-0000-0000-000000000001', 'authenticated', 'authenticated',
  'chi@test.local', extensions.crypt('matkhau-local', extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{}', now(), now(), '', '', '', ''
);
insert into auth.identities (id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
values (gen_random_uuid(), '0000000a-0000-0000-0000-000000000001', '0000000a-0000-0000-0000-000000000001',
  '{"sub":"0000000a-0000-0000-0000-000000000001","email":"chi@test.local"}', 'email', now(), now(), now());

insert into public.teachers (id, email, name) values ('0000000a-0000-0000-0000-000000000001', 'chi@test.local', 'Chị (test)');
insert into public.classes (id, teacher_id, name, grade) values
  ('0000000c-0000-0000-0000-000000000001', '0000000a-0000-0000-0000-000000000001', 'Toán 7', 7);
insert into public.students (teacher_id, class_id, code, token_hash, token_hint, token_rotated_at) values (
  '0000000a-0000-0000-0000-000000000001', '0000000c-0000-0000-0000-000000000001', 'TEST',
  encode(extensions.digest('test-token-local-0001' || 'local-pepper', 'sha256'), 'hex'), '0001', now()
);
