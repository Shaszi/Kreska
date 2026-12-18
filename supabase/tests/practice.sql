-- Uruchamiaj przez psql na lokalnej bazie po migracjach.
\set ON_ERROR_STOP on
begin;
set local plpgsql.check_asserts = on;
do $$
declare
  author_id uuid := gen_random_uuid();
  reader_id uuid := gen_random_uuid();
  reviewer_id uuid := gen_random_uuid();
  drawing_id uuid;
  practice_id uuid;
begin
  insert into auth.users (id, email)
    select id, id::text || '@example.test' from unnest(array[author_id, reader_id, reviewer_id]) as t(id);
  assert (select count(*) from public.profiles where id in (author_id, reader_id, reviewer_id)) = 3;
  insert into public.user_roles (user_id, role) values (reviewer_id, 'moderator');

  set local role authenticated;
  perform set_config('request.jwt.claim.sub', author_id::text, true);
  assert auth.uid() = author_id;
  insert into public.user_settings (settings) values ('{}');
  insert into public.drawing_references (name, strokes) values ('test', '[]') returning id into drawing_id;
  assert not has_column_privilege(current_user, 'public.drawing_references', 'publication', 'UPDATE');

  perform set_config('request.jwt.claim.sub', reader_id::text, true);
  assert not exists (select from public.drawing_references where id = drawing_id);
  assert not public.has_role('moderator');
  perform set_config('request.jwt.claim.sub', author_id::text, true);
  perform public.submit_reference_for_review(drawing_id);
  perform set_config('request.jwt.claim.sub', reviewer_id::text, true);
  assert public.has_role('moderator');
  assert exists (select from public.drawing_references where id = drawing_id and publication = 'pending');
  perform public.moderate_reference(drawing_id, true);

  perform set_config('request.jwt.claim.sub', reader_id::text, true);
  assert exists (select from public.drawing_references where id = drawing_id and publication = 'public');
  assert not exists (select from public.user_settings where user_id = author_id);
  insert into public.practice_sessions (mode, title, steps_total, reference_id)
    values ('reference', 'test', 1, drawing_id) returning id into practice_id;
  insert into public.practice_attempts (session_id, step_index, stroke, score)
    values (practice_id, 0, '{}', 85);
  assert not exists (select from public.daily_activity where user_id = reader_id);
  update public.practice_sessions set steps_completed = 1, completed_at = '2026-01-01 23:30+00'
    where id = practice_id;
  assert exists (select from public.daily_activity where user_id = reader_id
    and day = date '2026-01-02' and completed_count = 1);
  perform set_config('request.jwt.claim.sub', author_id::text, true);
  assert not exists (select from public.practice_sessions where id = practice_id);
  assert not exists (select from public.practice_attempts where session_id = practice_id);
  assert not exists (select from public.daily_activity where user_id = reader_id);
end $$;
rollback;
