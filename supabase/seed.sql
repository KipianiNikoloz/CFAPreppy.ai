insert into public.curriculum_versions (id, level, label, is_current)
values ('2026-level-i-v1', 'I', '2026 CFA Level I v1', true)
on conflict (id) do nothing;

insert into public.content_sources (id, name, license, allowed_hosts, active)
values
  ('owned-seed-bank', 'CFA Preppy owned seed bank', 'owned', array['local.cfa-preppy'], true),
  ('approved-editorial', 'Approved editorial submissions', 'approved', array['editorial.cfa-preppy'], true)
on conflict (id) do nothing;
