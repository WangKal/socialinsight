create extension if not exists "pgcrypto";

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  category text not null,
  title text not null,
  excerpt text not null,
  published_at timestamptz not null default now(),
  read_time_minutes integer not null default 5 check (read_time_minutes > 0),
  intro text not null,
  sections jsonb not null default '[]'::jsonb,
  status text not null default 'draft' check (status in ('draft', 'published')),
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists blog_posts_public_listing_idx
  on public.blog_posts (status, featured desc, published_at desc);

alter table public.blog_posts enable row level security;

drop policy if exists "Published blog posts are public" on public.blog_posts;
create policy "Published blog posts are public"
  on public.blog_posts for select
  using (
    status = 'published'
    or exists (
      select 1 from public.profiles
      where profiles.user_id = auth.uid()
        and profiles.role in ('admin', 'super_admin', 'super-admin')
    )
  );

drop policy if exists "Admins can create blog posts" on public.blog_posts;
create policy "Admins can create blog posts"
  on public.blog_posts for insert
  with check (
    exists (
      select 1 from public.profiles
      where profiles.user_id = auth.uid()
        and profiles.role in ('admin', 'super_admin', 'super-admin')
    )
  );

drop policy if exists "Admins can update blog posts" on public.blog_posts;
create policy "Admins can update blog posts"
  on public.blog_posts for update
  using (
    exists (
      select 1 from public.profiles
      where profiles.user_id = auth.uid()
        and profiles.role in ('admin', 'super_admin', 'super-admin')
    )
  )
  with check (
    exists (
      select 1 from public.profiles
      where profiles.user_id = auth.uid()
        and profiles.role in ('admin', 'super_admin', 'super-admin')
    )
  );

drop policy if exists "Admins can delete blog posts" on public.blog_posts;
create policy "Admins can delete blog posts"
  on public.blog_posts for delete
  using (
    exists (
      select 1 from public.profiles
      where profiles.user_id = auth.uid()
        and profiles.role in ('admin', 'super_admin', 'super-admin')
    )
  );


insert into public.blog_posts
  (slug, category, title, excerpt, published_at, read_time_minutes, intro, sections, status, featured)
values
  ('beyond-sentiment-understanding-why', 'Audience Intelligence', 'Beyond sentiment: understanding the why behind public conversation', 'Positive, negative and neutral labels are only the beginning. The real value lies in the motivations, context and narratives beneath them.', '2025-06-18T12:00:00.000Z', 6, 'Sentiment scores can tell you the direction of a conversation. They rarely tell you what is driving it. For organisations making consequential decisions, that distinction matters.', '[{"heading":"A score is a signal, not an explanation","paragraphs":["A sudden drop in sentiment may reflect product frustration, a broader social concern, a misunderstood announcement or a fast-moving narrative. The score alone cannot distinguish between them.","Audience intelligence adds the missing context by examining recurring language, emotional cues, conversation clusters and the motivations people express."]},{"heading":"Context changes the decision","paragraphs":["When teams understand why an audience is responding in a particular way, they can choose a more relevant response. A communications team might clarify a message, while a product team may need to address a recurring experience.","The goal is not simply to report movement. It is to connect that movement to evidence that supports action."]},{"heading":"Build a richer view of the audience","paragraphs":["Combine sentiment with themes, narrative momentum, audience language and changes over time. This creates a more useful picture of what people care about and how those concerns are evolving."]}]'::jsonb, 'published', true),
  ('early-signals-before-crisis', 'Narrative Intelligence', 'How to spot an emerging narrative before it becomes a crisis', 'The earliest warning signs are often small, repeated patterns—not viral moments. Here is what communications teams should look for.', '2025-06-10T12:00:00.000Z', 5, 'Most narratives do not appear fully formed. They begin as scattered questions, shared phrases and recurring concerns that gradually find a common frame.', '[{"heading":"Watch repetition, not only reach","paragraphs":["A low-volume idea repeated across distinct communities can be more meaningful than a single high-reach post. Repetition shows that an interpretation is becoming easier for people to recognise and share.","Track recurring language, common sources of confusion and the communities where a theme is taking hold."]},{"heading":"Look for narrative bridges","paragraphs":["Narratives accelerate when a new event connects with an existing concern. These bridges give people a familiar way to interpret unfamiliar information.","Mapping those connections helps teams understand not only what is being said, but why the story is resonating now."]},{"heading":"Respond with proportional clarity","paragraphs":["Early insight creates room for a measured response. Clarify facts, address the underlying concern and avoid amplifying a narrative before its trajectory is understood."]}]'::jsonb, 'published', false),
  ('audience-intelligence-vs-social-listening', 'Strategy', 'Audience intelligence vs. social listening: what is the difference?', 'Both begin with public conversation, but they answer very different questions for decision-makers.', '2025-05-29T12:00:00.000Z', 4, 'Social listening is useful for monitoring activity. Audience intelligence goes further by interpreting the people, perceptions and motivations represented in that activity.', '[{"heading":"Monitoring tells you what happened","paragraphs":["Listening tools commonly track mentions, engagement, reach and sentiment. These measures establish the size and direction of a conversation.","They are valuable operational signals, but they can leave strategic teams asking the same question: what does this mean?"]},{"heading":"Intelligence builds meaning","paragraphs":["Audience intelligence examines themes, narratives, emotional context and expressed motivations. It looks for patterns that explain why an issue matters to an audience.","That additional layer supports communications, brand, customer experience and policy decisions."]},{"heading":"Use both at the right level","paragraphs":["Use listening to maintain awareness and intelligence to develop understanding. Together they move a team from observation to informed action."]}]'::jsonb, 'published', false),
  ('reputation-is-shaped-in-conversation', 'Reputation', 'Your reputation is being shaped in conversations you may not see', 'Reputation does not live in a dashboard score. It develops through the stories, experiences and expectations audiences share.', '2025-05-21T12:00:00.000Z', 6, 'Organisational reputation is continuously negotiated in public. Every shared experience can reinforce an existing belief or introduce a new one.', '[{"heading":"Reputation is a pattern of expectations","paragraphs":["People interpret new information through what they already believe about an organisation. This means the same event can produce very different reactions across audience groups.","Understanding those existing expectations is essential to interpreting reputation risk accurately."]},{"heading":"Find the stories beneath the metric","paragraphs":["A reputation score compresses many experiences into one number. Explore the recurring stories behind that number: trust, reliability, fairness, quality or responsiveness.","These themes reveal where perception is resilient and where it may be vulnerable."]},{"heading":"Treat insight as an ongoing practice","paragraphs":["Reputation intelligence is most useful when observed over time. Track how narratives change, what triggers movement and whether organisational action is reflected in audience conversation."]}]'::jsonb, 'published', false),
  ('turning-conversation-data-into-action', 'Strategy', 'From conversation data to a decision your team can act on', 'A practical framework for moving from a large volume of public comments to a clear, evidence-led recommendation.', '2025-05-13T12:00:00.000Z', 7, 'More data does not automatically produce more clarity. Useful intelligence depends on a disciplined path from discovery to interpretation and action.', '[{"heading":"Begin with a decision, not a dashboard","paragraphs":["Define the question your team needs to answer. A focused question determines which conversations matter and prevents high-volume but irrelevant content from dominating the analysis."]},{"heading":"Separate patterns from examples","paragraphs":["Individual posts illustrate a theme; they do not establish one. Look for recurring ideas across sources, audiences and time periods before drawing a conclusion.","Then use representative examples to make the pattern understandable without overstating its prevalence."]},{"heading":"Connect evidence to an action","paragraphs":["A strong recommendation identifies what changed, why it matters, who it affects and what the organisation can do next. This is the step that transforms analysis into intelligence."]}]'::jsonb, 'published', false),
  ('language-culture-and-local-context', 'Research', 'Why language and local context matter in audience analysis', 'Slang, code-switching and cultural references carry meaning that generic classification can easily miss.', '2025-05-02T12:00:00.000Z', 5, 'Public conversation is shaped by culture. Words change meaning by community, place and moment, making local context central to reliable interpretation.', '[{"heading":"Language is more than vocabulary","paragraphs":["Tone can be expressed through slang, irony, code-switching and shared references. A literal reading may classify the words correctly while missing the speaker''s meaning entirely."]},{"heading":"Context improves confidence","paragraphs":["Analysts should examine the conversation surrounding a phrase, the audience using it and how its use changes over time. This reduces the risk of turning cultural nuance into a misleading label.","Human review remains important when language is ambiguous or when findings will support high-stakes decisions."]},{"heading":"Design intelligence for the audience","paragraphs":["Strong audience analysis respects how people actually communicate. The closer the analysis is to lived language, the more useful its conclusions become."]}]'::jsonb, 'published', false)
on conflict (slug) do nothing;
