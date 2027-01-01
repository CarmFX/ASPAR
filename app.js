/* ============================================================================
   ASPAR Chamber (AREL Edition) — Complete Client-Side Application
   Static-hostable for GitHub Pages · No backend · Pure Vanilla JS (ES2020)
   Knowledge Base:
     - 3v3_Debate_Frameworks_and_Roles_Playbook_AREL.docx
     - Debate_Strong_Phrases_Guide_AREL.docx
   ============================================================================ */

(() => {
  'use strict';

  /* ==========================================================================
     1. CORE KNOWLEDGE BASE (EXACT FROM ATTACHED PLAYBOOK & PHRASE GUIDE)
     ========================================================================== */

  const CORE_FRAMEWORKS = {
    AREL: {
      name: 'AREL',
      purpose: 'Building Your Own Arguments (Official ASPAR Structure)',
      steps: [
        { k: 'A', label: 'Assertion', desc: 'State your main point in one crisp, clear sentence.' },
        { k: 'R', label: 'Reasoning', desc: 'Explain the logic behind it. Why is it true? How do people, schools, or governments actually react?' },
        { k: 'E', label: 'Evidence / Example', desc: 'Back it up with a credible real-world case, study, or relatable everyday scenario.' },
        { k: 'L', label: 'Link Back', desc: 'Explain why this matters (the Impact) AND link it straight back to the motion so the judge sees your side wins.' }
      ],
      workedExample: {
        motion: 'Ban Smartphones in High Schools',
        lines: [
          'A (Assertion): Banning phones directly improves classroom focus and learning.',
          'R (Reasoning): Even when a phone sits face-down on a desk, notifications trigger an automatic urge to check it, forcing a student’s brain to reset every few minutes.',
          'E (Evidence): High schools in France and several US school districts that locked phones in pouches saw higher test scores and fewer classroom disruptions within a single semester.',
          'L (Link Back): Better focus leads to stronger grades and real study habits—especially for struggling students who can’t afford private tutoring. Because our side protects daily learning for every student, we clearly win this motion.'
        ]
      }
    },
    TBBT: {
      name: 'T-B-B-T',
      purpose: 'Rebutting the Other Side (4-Step Direct Refutation)',
      steps: [
        { k: 'T', label: 'They said', desc: 'Briefly name the opponent’s exact point so the judge knows where to look on their notes.' },
        { k: 'B', label: 'But', desc: 'State your direct counter-claim (or turn their argument around) in one sharp sentence.' },
        { k: 'B', label: 'Because', desc: 'Give the logic or real-world reason why their argument breaks down.' },
        { k: 'T', label: 'Therefore', desc: 'Spell out the damage done to their case (their benefit disappears or flips against them).' }
      ],
      workedExample: {
        motion: 'Ban Smartphones in High Schools (Opp rebutting Gov)',
        lines: [
          'T (They said): Government argued that banning phones will automatically make students focus better in class.',
          'B (But): In reality, a total ban doesn’t fix distraction—it just pushes it underground and wastes teaching time.',
          'B (Because): Students still bring burner phones, hide devices in their bags, or spend half the class arguing with teachers who are now forced to act like security guards instead of educators.',
          'T (Therefore): Government doesn’t actually get the calm, focused classroom they promised; they just create constant conflict between students and teachers.'
        ]
      }
    },
    SRP: {
      name: 'S-R-P',
      purpose: 'Weighing & Minimizing Impact (Proving Your Side Matters More)',
      steps: [
        { k: 'S', label: 'Scale', desc: 'Compare how many people are affected and how deeply it impacts their daily lives.' },
        { k: 'R', label: 'Reversibility', desc: 'Compare which harm can be fixed later versus which harm is permanent or hard to undo.' },
        { k: 'P', label: 'Probability', desc: 'Compare which outcome is actually more likely to happen in the real world (not just in theory).' }
      ],
      workedExample: {
        motion: 'Ban Smartphones in High Schools (Gov weighing vs. Emergency Contact)',
        lines: [
          'S (Scale): Opposition is talking about rare emergencies where a parent needs instant contact—which school offices already handle. We’re talking about 6 hours of daily learning loss for every single student.',
          'R (Reversibility): A slightly delayed message from a parent is an inconvenience you can solve with a front-office call. Years of falling behind in school and losing attention span are much harder to undo.',
          'P (Probability): Classroom distraction happens every single day with 100% certainty, while the extreme emergency scenario Opposition relies on is rare.'
        ]
      }
    }
  };

  const CANONICAL_ORDER = ['PM', 'LO', 'DPM', 'DLO', 'GW', 'OW', 'OR', 'GR'];

  const SPEAKER_ROLES = {
    PM: {
      id: 'PM',
      name: 'Prime Minister',
      shortName: 'PM',
      side: 'gov',
      isReply: false,
      blueprint: 'C-M-A',
      blueprintParts: ['C: Context/Defs/Framework', 'M: Model/Stance', 'A: 2 AREL Args'],
      goldenRule: 'Hit with best points first. Never soften a motion (if it says "abolish", defend a full ban).',
      watchOutFor: 'Don’t spend 3 minutes on definitions, and never soften a motion.',
      summary: 'Context/Defs/Framework → Model → 2 Args (AREL)',
      howItSounds: 'Today we’re debating whether high schools should ban smartphones. Right now, classroom focus is collapsing, and this round should be decided on student welfare. Under our model, students place phones in lockable pouches during school hours...',
      noteSections: [
        { key: 'context', label: 'C — Context, Definitions & Framework', hint: 'Explain the real-world problem, define key terms fairly, and set your winning metric.' },
        { key: 'model', label: 'M — Model / Stance & Team Split', hint: 'State clearly what Gov is doing (THW) or defending (THBT) and preview your points.' },
        { key: 'arg1', label: 'A — Argument 1 (AREL)', hint: 'Assertion → Reasoning → Evidence/Example → Link Back' },
        { key: 'arg2', label: 'A — Argument 2 (AREL)', hint: 'Assertion → Reasoning → Evidence/Example → Link Back' }
      ]
    },
    LO: {
      id: 'LO',
      name: 'Leader of Opposition',
      shortName: 'LO',
      side: 'opp',
      isReply: false,
      blueprint: 'S-R-A',
      blueprintParts: ['S: Stance/Counter-Model', 'R: Rebut PM (T-B-B-T)', 'A: 2 AREL Args'],
      goldenRule: 'Clash directly with PM. Don’t waste time nitpicking definitions unless genuinely unfair.',
      watchOutFor: 'Don’t waste time nitpicking PM’s definitions unless they are genuinely unfair. Get straight into clashing.',
      summary: 'Stance/Counter-model → Rebut PM (TBBT) → 2 Args (AREL)',
      howItSounds: 'On Opposition, we don’t defend chaos; we defend structured classroom rules where teachers decide when phones are put away. First, let’s rebut PM’s focus argument...',
      noteSections: [
        { key: 'stance', label: 'S — Stance / Counter-Model', hint: 'State what Opp defends—status quo or a smarter alternative.' },
        { key: 'rebut', label: 'R — Rebut PM (T-B-B-T)', hint: 'They said → But → Because → Therefore (attack both PM points).' },
        { key: 'arg1', label: 'A — Argument 1 (AREL)', hint: 'Assertion → Reasoning → Evidence/Example → Link Back' },
        { key: 'arg2', label: 'A — Argument 2 (AREL)', hint: 'Assertion → Reasoning → Evidence/Example → Link Back' }
      ]
    },
    DPM: {
      id: 'DPM',
      name: 'Deputy Prime Minister',
      shortName: 'DPM',
      side: 'gov',
      isReply: false,
      blueprint: 'R-R-A',
      blueprintParts: ['R: Rebut LO (T-B-B-T)', 'R: Rebuild PM', 'A: 1–2 New AREL Args'],
      goldenRule: '50% clash & rebuilding, 50% new point.',
      watchOutFor: 'Don’t just repeat PM’s speech. Spend roughly half your time on rebuttal/rebuilding and half on your new argument.',
      summary: 'Rebut LO (TBBT) → Rebuild PM → 1–2 New Args (AREL)',
      howItSounds: 'Before I bring our third argument on student mental health, let’s deal with what Leader of Opposition just said...',
      noteSections: [
        { key: 'rebut', label: 'R — Rebut LO (T-B-B-T)', hint: 'Direct rebuttal, turning, or minimizing LO’s core claims.' },
        { key: 'rebuild', label: 'R — Rebuild PM', hint: 'Repair holes LO poked in Prime Minister’s case.' },
        { key: 'arg', label: 'A — Add New Argument(s) (AREL)', hint: 'Fresh stakeholder or deeper mechanism (A-R-E-L).' }
      ]
    },
    DLO: {
      id: 'DLO',
      name: 'Deputy Leader of Opposition',
      shortName: 'DLO',
      side: 'opp',
      isReply: false,
      blueprint: 'R-R-A',
      blueprintParts: ['R: Rebut DPM & PM (T-B-B-T)', 'R: Rebuild LO', 'A: 1–2 New AREL Args'],
      goldenRule: 'Don’t ignore DPM’s new point—otherwise it stands untouched on the judge’s notes.',
      watchOutFor: 'Make sure you actually answer DPM’s new point—if you only rebut PM, DPM’s argument stands untouched.',
      summary: 'Rebut DPM & PM (TBBT) → Rebuild LO → 1–2 New Args (AREL)',
      howItSounds: 'DPM just argued that banning phones improves mental health by stopping cyberbullying at school. But cyberbullying doesn’t happen during math class—it happens at 10 PM at home...',
      noteSections: [
        { key: 'rebut', label: 'R — Rebut DPM & PM (T-B-B-T)', hint: 'Directly answer DPM’s new extension and hit PM’s case again.' },
        { key: 'rebuild', label: 'R — Rebuild LO', hint: 'Defend LO’s stance and arguments where DPM attacked them.' },
        { key: 'arg', label: 'A — Add New Argument(s) (AREL)', hint: 'Fresh Opp material (e.g., rural/public school realities, enforcement costs).' }
      ]
    },
    GW: {
      id: 'GW',
      name: 'Government Whip',
      shortName: 'GW',
      side: 'gov',
      isReply: false,
      blueprint: 'C-W',
      blueprintParts: ['C: 2–3 Clashes (T-B-B-T)', 'W: Weighing (S-R-P)'],
      goldenRule: 'ZERO new arguments! Judges are required to ignore new constructive arguments from Whips.',
      watchOutFor: 'Never introduce a brand-new constructive argument as Whip—stick to rebuttal, deeper analysis, and weighing.',
      summary: '2–3 Clashes (TBBT) → Weighing (S-R-P)',
      howItSounds: 'This whole round comes down to two clashes: First, which side actually helps students learn? Second, which side prepares teens better for real life?...',
      noteSections: [
        { key: 'clash1', label: 'C — Clash 1 (T-B-B-T)', hint: 'Group the round into the biggest question #1 and dismantle Opp.' },
        { key: 'clash2', label: 'C — Clash 2 (T-B-B-T)', hint: 'Resolve question #2 using T-B-B-T and defend Gov.' },
        { key: 'weighing', label: 'W — Weighing (S-R-P)', hint: 'Scale, Reversibility, Probability — prove Gov’s impacts outweigh Opp’s best case.' }
      ]
    },
    OW: {
      id: 'OW',
      name: 'Opposition Whip',
      shortName: 'OW',
      side: 'opp',
      isReply: false,
      blueprint: 'C-W',
      blueprintParts: ['C: 2–3 Clashes (T-B-B-T)', 'W: Weighing (S-R-P)'],
      goldenRule: 'ZERO new arguments! Clean-up hitter showing Gov fails in practice and Opp wins weighing.',
      watchOutFor: 'Do not bring in a brand-new argument. Show why Gov’s model fails in practice and why Opp’s impacts win.',
      summary: '2–3 Clashes (TBBT) → Weighing (S-R-P)',
      howItSounds: 'Let’s zoom out and look at the two questions that decide this debate: Does a blanket ban actually work, and who pays the price when it fails?...',
      noteSections: [
        { key: 'clash1', label: 'C — Clash 1 (T-B-B-T)', hint: 'Core battleground #1 — shut down Gov & DPM’s strongest points.' },
        { key: 'clash2', label: 'C — Clash 2 (T-B-B-T)', hint: 'Core battleground #2 — prove Opp’s reality holds.' },
        { key: 'weighing', label: 'W — Weighing (S-R-P)', hint: 'Scale, Reversibility, Probability — show Opp is more realistic, fairer, and avoids irreversible harm.' }
      ]
    },
    OR: {
      id: 'OR',
      name: 'Opposition Reply',
      shortName: 'OR',
      side: 'opp',
      isReply: true,
      blueprint: 'W-W',
      blueprintParts: ['W: Why Opp Won Top 2 Clashes', 'W: Weighing (S-R-P)'],
      goldenRule: 'Calm judge tone. NO new arguments, NO new examples, NO new rebuttals, and NO POIs.',
      watchOutFor: 'No new arguments, no new examples, no new rebuttals, and no POIs. Drop the aggressive tone.',
      summary: 'Why you won top 2 clashes → Weighing (S-R-P)',
      howItSounds: 'If you step back as an adjudicator and look at today’s round, two questions decided the outcome...',
      noteSections: [
        { key: 'clashes', label: 'W — Why Opp Won the Top 2 Clashes', hint: 'Calm, biased-judge summary of the 2 biggest issues.' },
        { key: 'weighing', label: 'W — Final Weighing (S-R-P)', hint: 'Compare both best cases side-by-side: scale, reversibility, probability.' }
      ]
    },
    GR: {
      id: 'GR',
      name: 'Government Reply',
      shortName: 'GR',
      side: 'gov',
      isReply: true,
      blueprint: 'W-W',
      blueprintParts: ['W: Why Gov Won Top 2 Clashes', 'W: Weighing (S-R-P)'],
      goldenRule: 'Calm judge tone. NO new arguments, NO new examples, NO new rebuttals, and NO POIs.',
      watchOutFor: 'No new arguments, no new examples, no new rebuttals, and no POIs. Sound like a calm, confident judge explaining the ballot.',
      summary: 'Why you won top 2 clashes → Weighing (S-R-P)',
      howItSounds: 'If you step back as an adjudicator and look at today’s round, Government carried the burden on both decisive clashes...',
      noteSections: [
        { key: 'clashes', label: 'W — Why Gov Won the Top 2 Clashes', hint: 'Calm, biased-judge summary of the 2 biggest issues.' },
        { key: 'weighing', label: 'W — Final Weighing (S-R-P)', hint: 'Compare both best cases side-by-side: scale, reversibility, probability.' }
      ]
    }
  };

  /* All 32 Phrases verbatim from Debate_Strong_Phrases_Guide_AREL.docx */
  const PHRASE_BANK = [
    // Section A: Fill-in-the-Blank Phrases (14)
    { id: 'A1', section: 'Fill-in-the-Blank', category: 'Framing', arelTag: 'A · Assertion', starter6: true,
      text: "The real question in this round isn't [X]; it's [Y].",
      hint: '[X]: Distracting/surface-level issue · [Y]: Deeper, more important issue favoring your side.',
      example: "The real question in this round isn't whether AI makes homework faster; it's whether students are still learning how to think for themselves.",
      matchRegex: /the real question in this round (?:isn't|is not)\b.{2,110}?\b(?:it's|it is)\b/i },
    { id: 'A2', section: 'Fill-in-the-Blank', category: 'Framing', arelTag: 'A · Assertion', starter6: false,
      text: 'This whole debate comes down to one simple trade-off: [X] versus [Y].',
      hint: '[X]: Value Opp protects · [Y]: Bigger value your side protects.',
      example: 'This whole debate comes down to one simple trade-off: short-term convenience versus long-term student mental health.',
      matchRegex: /this (?:whole )?debate comes down to (?:one simple|a simple|one) trade[- ]?off/i },
    { id: 'A3', section: 'Fill-in-the-Blank', category: 'Framing', arelTag: 'A · Assertion', starter6: false,
      text: 'Before we even get to [X], we have to look at [Y].',
      hint: '[X]: Secondary detail · [Y]: Basic starting reality or root problem.',
      example: 'Before we even get to how much a ban costs to enforce, we have to look at how much harm social media is doing to kids right now.',
      matchRegex: /before we even get to\b.{2,100}?\bwe (?:have to|need to|must) look at\b/i },
    { id: 'A4', section: 'Fill-in-the-Blank', category: 'Framing', arelTag: 'A · Assertion', starter6: true,
      text: "So the choice isn't between [X] and [Y]. It's about [Z].",
      hint: '[X]/[Y]: Extremes (False Dilemma) · [Z]: Balanced, realistic choice you defend.',
      example: "So the choice isn't between total censorship and a lawless internet. It's about setting basic safety rules that protect teenagers.",
      matchRegex: /(?:so )?the choice (?:isn't|is not) between\b.{2,110}?\b(?:it's|it is) about\b/i },

    { id: 'A5', section: 'Fill-in-the-Blank', category: 'Rebuttal', arelTag: 'T-B-B-T', starter6: false,
      text: 'The other side is confusing [X] with [Y].',
      hint: '[X]: Surface metric/intent · [Y]: Real-world outcome that matters.',
      example: 'The other side is confusing having access to information with actually understanding it.',
      matchRegex: /(?:the other side|government|opposition|they) (?:is|are) confusing\b.{2,80}?\bwith\b/i },
    { id: 'A6', section: 'Fill-in-the-Blank', category: 'Rebuttal', arelTag: 'T-B-B-T', starter6: true,
      text: "Even if [X] is true, it still doesn't solve [Y].",
      hint: '[X]: Opponent’s best claim (concede briefly) · [Y]: Core unfixed problem.',
      example: "Even if stricter dress codes reduce a few distractions, they still don't solve the real causes of low grades like overcrowded classrooms.",
      matchRegex: /even if\b.{2,100}?\b(?:still doesn't|still don't|still won't|does not) solve\b/i },
    { id: 'A7', section: 'Fill-in-the-Blank', category: 'Rebuttal', arelTag: 'T-B-B-T', starter6: false,
      text: "They're treating [X] as the cause, when it's actually just a symptom of [Y].",
      hint: '[X]: Visible problem · [Y]: Deeper root cause.',
      example: "They're treating smartphone addiction as the cause of teen loneliness, when it's actually just a symptom of teens having nowhere safe to hang out in real life.",
      matchRegex: /treating\b.{2,100}?\bas the cause.{0,55}symptom of\b/i },
    { id: 'A8', section: 'Fill-in-the-Blank', category: 'Rebuttal', arelTag: 'T-B-B-T', starter6: false,
      text: 'Whatever we save on [X] gets completely wiped out by [Y].',
      hint: '[X]: Opponent’s promised gain · [Y]: Bigger cost or backlash.',
      example: 'Whatever energy we save on more efficient AI chips gets completely wiped out by companies running billions more prompts every day.',
      matchRegex: /whatever\b.{0,45}?\b(?:we|they) save on\b.{2,100}?\bwiped out by\b/i },
    { id: 'A9', section: 'Fill-in-the-Blank', category: 'Rebuttal', arelTag: 'T-B-B-T', starter6: false,
      text: "Making [X] easier didn't fix [Y]; it just made it worse.",
      hint: '[X]: Policy/shortcut · [Y]: Problem it was supposed to fix.',
      example: "Making credit cards easier to get didn't fix household debt; it just made it worse.",
      matchRegex: /making\b.{2,80}?\beasier(?:\s+to\s+\w+)?\s+(?:didn't|did not|doesn't) fix\b.{2,80}?\bjust made it worse\b/i },

    { id: 'A10', section: 'Fill-in-the-Blank', category: 'Weighing', arelTag: 'L · S-R-P', starter6: false,
      text: 'At best, their side gives you [X]. Our side protects [Y].',
      hint: '[X]: Ceiling of Opp’s case · [Y]: Bigger/more urgent outcome on your side.',
      example: 'At best, their side gives you slightly faster test grading. Our side protects fair, human feedback that actually helps students improve.',
      matchRegex: /at best.{1,15}their side gives (?:you|us)\b.{2,90}?\bour side protects\b/i },
    { id: 'A11', section: 'Fill-in-the-Blank', category: 'Weighing', arelTag: 'L · S-R-P', starter6: true,
      text: "You can always fix [X] later, but you can't undo [Y].",
      hint: '[X]: Reversible downside · [Y]: Permanent/irreversible harm.',
      example: "You can always adjust a business tax later, but you can't undo permanent damage to a local ecosystem.",
      matchRegex: /you can always (?:fix|adjust|change|tweak)\b.{2,80}?\blater.{0,25}\b(?:can't|cannot) undo\b/i },
    { id: 'A12', section: 'Fill-in-the-Blank', category: 'Weighing', arelTag: 'L · S-R-P', starter6: false,
      text: "Notice the difference in scale: they're talking about [X], while we're talking about [Y].",
      hint: '[X]: Rare edge case/minor harm · [Y]: Massive everyday reality.',
      example: "Notice the difference in scale: they're talking about minor inconvenience for a few drivers, while we're talking about daily air quality for an entire city.",
      matchRegex: /notice the difference in scale.{0,30}(?:they're|they are) talking about\b/i },

    { id: 'A13', section: 'Fill-in-the-Blank', category: 'Transitions', arelTag: 'Structure', starter6: false,
      text: "Now that we've dealt with [X], let's look at [Y].",
      hint: '[X]: Finished point · [Y]: Next major argument.',
      example: "Now that we've dealt with their economic claim, let's look at how this policy actually affects everyday families.",
      matchRegex: /now that (?:we've|we have) dealt with\b.{2,70}?\blet's look at\b/i },
    { id: 'A14', section: 'Fill-in-the-Blank', category: 'Transitions', arelTag: 'R · Reasoning', starter6: false,
      text: 'If you buy [X], then [Y] automatically follows.',
      hint: '[X]: Proven premise · [Y]: Logical conclusion that wins.',
      example: 'If you buy that teenagers care deeply about peer approval, then social media algorithms pushing viral trends will automatically shape their habits.',
      matchRegex: /if you buy\b.{2,130}?\bautomatically\s+(?:follows|shape|shapes|happens|leads)/i },

    // Section B: Pure Phrases (18)
    { id: 'B1', section: 'Pure Phrase', category: 'Opening', arelTag: 'A · Assertion', starter6: false,
      text: "Let's be honest about what's actually happening here.",
      hint: 'Opening a speech or cutting through complexity with a reality check.',
      example: "Let's be honest about what's actually happening here: most students aren't using AI to study smarter—they're using it to skip the work.",
      matchRegex: /let's be honest about what's actually happening/i },
    { id: 'B2', section: 'Pure Phrase', category: 'Opening', arelTag: 'T-B-B-T', starter6: true,
      text: 'On paper, that sounds great. In real life, it falls apart.',
      hint: 'Opening a rebuttal against an idealistic or overly theoretical plan.',
      example: 'On paper, that sounds great. In real life, it falls apart the second underfunded schools try to enforce it.',
      matchRegex: /on paper.{1,10}that sounds great.{0,15}in real life.{0,10}falls apart/i },
    { id: 'B3', section: 'Pure Phrase', category: 'Opening', arelTag: 'T-B-B-T', starter6: false,
      text: "Here's the problem with that whole line of thinking.",
      hint: 'Starting your rebuttal section cleanly.',
      example: "Here's the problem with that whole line of thinking: it assumes companies will do the right thing without anyone forcing them to.",
      matchRegex: /here's the problem with that (?:whole )?line of thinking/i },
    { id: 'B4', section: 'Pure Phrase', category: 'Opening', arelTag: 'Framing', starter6: false,
      text: "Let's zoom out for a second.",
      hint: 'Starting a big-picture framing point when stuck in tiny details.',
      example: "Let's zoom out for a second. Why do we even have public libraries in the first place?",
      matchRegex: /let's zoom out for a (?:second|moment)/i },
    { id: 'B5', section: 'Pure Phrase', category: 'Opening', arelTag: 'T-B-B-T', starter6: false,
      text: "There's a big gap between what they're promising and what actually happens.",
      hint: 'Practical/mechanistic attack on the other team’s policy.',
      example: "There's a big gap between what they're promising and what actually happens when you cut funding for public transit.",
      matchRegex: /big gap between what (?:they're|they are) promising and what actually happens/i },

    { id: 'B6', section: 'Pure Phrase', category: 'Pivots', arelTag: 'L · Link Back', starter6: true,
      text: "And here's why that actually matters.",
      hint: 'Bridge right after Evidence (E) straight into Link Back (L).',
      example: "Teen sleep has dropped by over an hour in the last decade. And here's why that actually matters: sleep loss directly drives anxiety and lower grades.",
      matchRegex: /(?:and )?here's why that actually matters/i },
    { id: 'B7', section: 'Pure Phrase', category: 'Pivots', arelTag: 'T-B-B-T', starter6: false,
      text: 'Follow that logic one step further.',
      hint: 'Expose an absurd or dangerous consequence of opponent’s logic.',
      example: 'Follow that logic one step further—should we ban sports, clubs, and school events too?',
      matchRegex: /follow that logic one step further/i },
    { id: 'B8', section: 'Pure Phrase', category: 'Pivots', arelTag: 'S-R-P', starter6: false,
      text: "Even if that's true, it misses the bigger picture.",
      hint: 'Mid-rebuttal pivot to concede a minor point and hit weighing.',
      example: "Even if that's true, it misses the bigger picture of keeping hospitals open.",
      matchRegex: /even if that's true.{0,12}misses the bigger picture/i },
    { id: 'B9', section: 'Pure Phrase', category: 'Pivots', arelTag: 'R · Reasoning', starter6: false,
      text: 'That sounds logical, until you look at how people actually behave.',
      hint: 'Dismantle a common-sense claim using human psychology or incentives.',
      example: 'Lowering the speed limit sounds logical, until you look at how people actually behave when roads are still built like highways.',
      matchRegex: /sounds logical.{0,12}until you look at how people actually behave/i },
    { id: 'B10', section: 'Pure Phrase', category: 'Pivots', arelTag: 'T-B-B-T', starter6: false,
      text: "That's the catch they aren't talking about.",
      hint: 'Reveal a hidden cost, loophole, or unintended side effect.',
      example: "Free apps sound great for users. That's the catch they aren't talking about: you pay with your personal data.",
      matchRegex: /that's the catch (?:they aren't|they are not) talking about/i },
    { id: 'B11', section: 'Pure Phrase', category: 'Pivots', arelTag: 'T-B-B-T', starter6: false,
      text: 'Notice what they had to ignore to make that point.',
      hint: 'Point out a blind spot or missing stakeholder.',
      example: "Notice what they had to ignore to make that point: they didn't mention rural students once.",
      matchRegex: /notice what they had to ignore to make that point/i },
    { id: 'B12', section: 'Pure Phrase', category: 'Pivots', arelTag: 'L · S-R-P', starter6: false,
      text: 'Even if we give them their best-case scenario, they still lose.',
      hint: 'Power pivot before your strongest weighing argument.',
      example: "Even if we give them their best-case scenario and every company follows the rule, they still lose.",
      matchRegex: /even if we give them their best[- ]case scenario.{0,80}?they still lose/i },
    { id: 'B13', section: 'Pure Phrase', category: 'Pivots', arelTag: 'T-B-B-T', starter6: false,
      text: "Don't let them move the goalpost.",
      hint: 'When the opponent changes definitions or backs away from their burden.',
      example: "Don't let them move the goalpost.",
      matchRegex: /don't let them move the goalpost/i },

    { id: 'B14', section: 'Pure Phrase', category: 'Closing', arelTag: 'L · Link Back', starter6: false,
      text: "At the end of the day, that's the only thing that matters.",
      hint: 'Lock in your winning metric at the end of weighing.',
      example: "At the end of the day, keeping people safe is the only thing that matters.",
      matchRegex: /at the end of the day.{0,70}?only thing that matters/i },
    { id: 'B15', section: 'Pure Phrase', category: 'Closing', arelTag: 'T-B-B-T', starter6: false,
      text: 'Once you see that, the rest of their case collapses.',
      hint: 'Close a rebuttal after knocking down a foundational premise.',
      example: 'Once you see that they don’t deter billionaires, the rest of their case collapses.',
      matchRegex: /once you see that.{0,70}?(?:the )?rest of their case collapses/i },
    { id: 'B16', section: 'Pure Phrase', category: 'Closing', arelTag: 'L · Link Back', starter6: false,
      text: 'That alone is enough to win this round.',
      hint: 'Tie your strongest argument back to the ballot.',
      example: 'That alone is enough to win this round.',
      matchRegex: /that alone is enough to win (?:this|the) round/i },
    { id: 'B17', section: 'Pure Phrase', category: 'Closing', arelTag: 'Defense', starter6: false,
      text: "We don't need a perfect world for our side to work—just a realistic one.",
      hint: 'Defend against opponent nitpicking minor flaws in your plan.',
      example: "We don't need a perfect world for our side to work—just a realistic one where harm goes way down.",
      matchRegex: /don't need a perfect world for our side to work/i },
    { id: 'B18', section: 'Pure Phrase', category: 'Closing', arelTag: 'L · S-R-P', starter6: false,
      text: "That's a risk we simply don't have to take.",
      hint: 'Close an argument against a dangerous, untested, or irreversible policy.',
      example: "That's a risk we simply don't have to take.",
      matchRegex: /that's a risk we simply don't have to take/i }
  ];

  const LOGICAL_FALLACIES = [
    { name: 'Hasty Generalization', desc: 'Drawing a broad conclusion from one anecdote or too small a sample.' },
    { name: 'Sweeping Generalization', desc: 'Applying a broad rule to every case without acknowledging clear exceptions.' },
    { name: 'False Cause', desc: 'Assuming A caused B just because A happened before B (post hoc / correlation ≠ causation).' },
    { name: 'Slippery Slope', desc: 'Claiming one small step will inevitably trigger an extreme chain of disasters.' },
    { name: 'False Dilemma', desc: 'Forcing an artificial either/or choice when realistic middle-ground options exist.' },
    { name: 'Circular Reasoning', desc: 'Restating the conclusion as its own proof without independent logic.' },
    { name: 'Weak Analogy', desc: 'Comparing two situations that differ in the exact factor that matters most.' }
  ];

  const MOTIONS_BANK = [
    // Education
    { cat: 'Education', text: 'This House would ban smartphones in all high schools.' },
    { cat: 'Education', text: 'This House would abolish graded homework for junior high school students.' },
    { cat: 'Education', text: 'This House believes that standardized college entrance exams do more harm than good.' },
    // AI & Tech
    { cat: 'AI & Tech', text: 'This House would allow generative AI tools in high school classroom assessments.' },
    { cat: 'AI & Tech', text: 'This House believes governments should heavily tax companies that replace human workers with AI.' },
    { cat: 'AI & Tech', text: 'This House would ban facial recognition surveillance in public spaces.' },
    // Social Media
    { cat: 'Social Media', text: 'This House would ban social media accounts for anyone under the age of 16.' },
    { cat: 'Social Media', text: 'This House believes algorithmic recommendation feeds should be legally prohibited for minors.' },
    { cat: 'Social Media', text: 'This House regrets the rise of influencer culture among Asian youth.' },
    // Family & Society
    { cat: 'Family & Society', text: 'This House believes adult children should be legally required to financially support aging parents.' },
    { cat: 'Family & Society', text: 'This House would mandate a paid gap year for civic or community service after high school.' },
    { cat: 'Family & Society', text: 'This House regrets the glorification of hustle culture.' },
    // Economics
    { cat: 'Economics', text: 'This House would adopt a four-day work week with no reduction in pay.' },
    { cat: 'Economics', text: 'This House would implement a universal basic income funded by taxing major tech corporations.' },
    { cat: 'Economics', text: 'This House would ban short-term rental platforms like Airbnb in major residential cities.' },
    // PH / Asian Context
    { cat: 'PH / Asian', text: 'This House believes DepEd should shift the K-12 academic calendar permanently back to June–March.' },
    { cat: 'PH / Asian', text: 'This House would phase out jeepneys nationwide only after government fully subsidizes modern replacements.' },
    { cat: 'PH / Asian', text: 'This House believes the Philippines should prioritize local manufacturing jobs over labor export policies for OFWs.' }
  ];

  const FILLER_PATTERNS = [
    { label: 'um', regex: /\bum+\b/gi },
    { label: 'uh', regex: /\buh+\b/gi },
    { label: 'uhm/er', regex: /\b(?:uhm+|er+)\b/gi },
    { label: 'like', regex: /\blike\b/gi },
    { label: 'well', regex: /(?:^|[.,;?!]\s+|\b(?:some|and|so|but)\s+)well\b/gi },
    { label: 'actually', regex: /\bactually\b/gi },
    { label: 'I mean', regex: /\bi mean\b/gi },
    { label: 'moving on', regex: /\bmoving on\b/gi },
    { label: 'you know', regex: /\byou know\b/gi },
    { label: 'basically', regex: /\bbasically\b/gi }
  ];

  const PH_VOCAB_PROMPT = 'AREL, T-B-B-T, S-R-P, THBT, THW, THP, POI, ASPAR, DepEd, CHED, LGU, barangay, pesos, OFW, public schools, K-12, Manila, provincial';

  const STORAGE_KEYS = {
    API_KEY: 'aspar_gemini_api_key',
    MODEL: 'aspar_gemini_model'
  };

  const DEFAULT_MODEL = 'gemini-3.5-flash-lite';
  const PRESET_MODELS = ['gemini-3.5-flash-lite', 'gemini-2.5-pro'];

  const KOKORO_CDN_URL = 'https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js';
  const KOKORO_MODEL_ID = 'onnx-community/Kokoro-82M-v1.0-ONNX';
  const KOKORO_VOICE_LABELS = {
    am_adam: 'Adam',
    am_michael: 'Michael',
    am_fenrir: 'Fenrir',
    am_liam: 'Liam',
    af_heart: 'Heart',
    af_bella: 'Bella',
    af_sky: 'Sky',
    bf_emma: 'Emma',
    bm_george: 'George'
  };

  function shouldPregenerateAiSeat(lineup, idx, getControllerFn) {
    if (!Array.isArray(lineup) || idx !== 0 || lineup.length === 0) return false;
    return getControllerFn(lineup[0]) === 'ai';
  }

  function normalizeModelName(raw) {
    const cleaned = String(raw || '').trim().replace(/^models\//i, '');
    if (!cleaned || cleaned.toLowerCase() === 'gemini-2.5-flash') {
      return DEFAULT_MODEL;
    }
    return cleaned;
  }

  /* ==========================================================================
     2. APPLICATION STATE
     ========================================================================== */

  const state = {
    view: 'setup', // 'setup' | 'prep' | 'chamber' | 'adjudication'
    mode: 'solo', // 'solo' | 'pvp'
    pvpNames: { gov: 'Player 1 (Gov)', opp: 'Player 2 (Opp)' },
    selectedSeats: { PM: true, DPM: false, GW: false, LO: true, DLO: false, OW: false, REPLY: false },
    seatControl: { PM: 'human', DPM: 'human', GW: 'human', LO: 'ai', DLO: 'ai', OW: 'ai', OR: 'ai', GR: 'human' },
    difficulty: 'college', // 'hs' | 'college' | 'pro'
    aiVoiceUri: '',
    aiRate: 1.0,
    ttsEngine: 'kokoro', // 'kokoro' | 'browser'
    kokoroVoice: 'am_adam',
    pregenAi: null, // { roleId, motion, difficulty, speechText, plannedPois, sentences, audioUrls: Map<number, string> }
    hideAiSubs: false,
    allowPhraseBank: true,

    motionCategory: 'All',
    selectedMotion: MOTIONS_BANK[0].text,
    customMotion: '',

    prepMinutes: 5,
    speakMinutes: 5,
    replyMinutes: 3,

    // Active round
    roundMotion: '',
    lineup: [], // array of role IDs in speaking order
    activeTurnIndex: 0,
    speeches: {}, // roleId -> speech record
    prepNotes: {}, // roleId -> { top3: ['','',''], html: '', fontSize: '16px' }
    liveFlowNotesHtml: '',
    activeChamberNoteTab: 'prep', // 'prep' | 'flow'
    activeChamberPrepRole: 'PM',
    activePrepRole: 'PM',
    lastFocusedNoteEl: null,

    // Prep timer
    prepRemainingSec: 300,
    prepRunning: false,
    prepInterval: null,
    prepAutoEnterTimer: null,
    prepLocked: false,
    aiFinishAutoTimer: null,

    // Chamber timer & bell state
    bellMuted: false,
    speechElapsedSec: 0,
    speechTotalSec: 300,
    protectedSec: 45,
    speechTimerInterval: null,
    speechPaused: false,
    bellFlags: { openStart: false, finalProt: false, timeUp: false, graceEnd: false },

    // Human speech capture
    humanActive: false,
    humanFinalTranscript: '',
    humanInterimTranscript: '',
    audioBlob: null,
    audioMimeType: 'audio/webm',

    // Pause tracking (word-gap ONLY, immune to background noise!)
    lastWordTimestamp: null,
    lastResultEndedSentence: false,
    lastWordCount: 0,
    pauseEvents: [], // { gapSec, type: 'deliberate'|'awkward'|'minor', afterWord }
    longestMidStallSec: 0,
    pauseHudInterval: null,
    currentGapRecorded: false,

    // AI turn state
    aiSpeechText: '',
    aiSentences: [],
    aiPlannedPois: [],
    aiPoisUsed: 0,
    aiCurrentSentenceIdx: 0,
    aiIsGenerating: false,
    aiIsPlaying: false,
    aiIsPaused: false,
    aiTranscriptRevealed: false,
    aiScheduledPoiTimers: [],
    aiHumanPoisTaken: 0,

    // POI state
    poiCooldownSec: 5,
    poiCooldownRemaining: 0,
    poiCooldownInterval: null,
    poiOfferPending: false,
    poiActive: false,
    poiTimerInterval: null,
    poiRemainingSec: 15,
    poiRecognition: null,
    poiDictating: false,
    poiPendingText: '',

    // Adjudication
    adjudication: null,
    selectedAuditRole: null
  };

  /* ==========================================================================
     3. UTILITY HELPERS
     ========================================================================== */

  const $ = (id) => document.getElementById(id);

  function fmtTime(totalSeconds) {
    const neg = totalSeconds < 0;
    const s = Math.max(0, Math.floor(Math.abs(totalSeconds)));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${neg ? '-' : ''}${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function countWords(text) {
    const clean = String(text || '').trim();
    if (!clean) return 0;
    return clean.split(/\s+/).filter(Boolean).length;
  }

  function splitSentences(text) {
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return [];
    return clean.match(/[^.!?]+(?:[.!?]+["']?|$)/g).map(s => s.trim()).filter(Boolean);
  }

  function showToast(msg, kind = 'ok', ms = 3400) {
    const c = $('toast-container');
    if (!c) return;
    const el = document.createElement('div');
    el.className = `toast ${kind}`;
    el.textContent = msg;
    c.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s';
      setTimeout(() => el.remove(), 260);
    }, ms);
  }

  function computeProtectedSeconds(minutes, isReply) {
    const total = Math.max(60, Math.round(minutes * 60));
    if (isReply) return total; // No POIs in Reply
    if (minutes >= 7) return 60; // First & last 1 min on 7-min+ speeches
    return Math.round(total * 0.15); // First & last 15% on shorter speeches
  }

  function computeOvertimePenalty(durationSec, allottedSec) {
    const actual = Math.max(0, Math.round(Number(durationSec) || 0));
    const allotted = Math.max(0, Math.round(Number(allottedSec) || 0));
    if (!allotted || actual <= allotted) {
      return { overtimeSec: 0, penalty: 0, label: 'On Time ✓' };
    }
    const over = actual - allotted;
    if (over <= 15) {
      return { overtimeSec: over, penalty: 0, label: `+${over}s (15s Grace)` };
    }
    if (over <= 30) {
      return { overtimeSec: over, penalty: 1, label: `+${over}s (-1 pt Method)` };
    }
    if (over <= 60) {
      return { overtimeSec: over, penalty: 2, label: `+${over}s (-2 pts Method)` };
    }
    return { overtimeSec: over, penalty: 3, label: `+${over}s (-3 pts max)` };
  }

  function buildLineupOrder(selectedSeats) {
    const active = CANONICAL_ORDER.filter(roleId => {
      if (roleId === 'OR' || roleId === 'GR') return Boolean(selectedSeats.REPLY);
      return Boolean(selectedSeats[roleId]);
    });
    return active;
  }

  function getSeatController(roleId) {
    if (state.mode === 'pvp') return 'human';
    return state.seatControl[roleId] || (SPEAKER_ROLES[roleId].side === 'gov' ? 'human' : 'ai');
  }

  function getSpeakerDisplayName(roleId) {
    const role = SPEAKER_ROLES[roleId];
    if (state.mode === 'pvp') {
      const pName = role.side === 'gov' ? state.pvpNames.gov : state.pvpNames.opp;
      return `${pName} (${role.shortName})`;
    }
    const ctrl = getSeatController(roleId);
    return `${role.name} (${role.shortName}) · ${ctrl === 'ai' ? 'AI' : 'Human'}`;
  }

  function countFillers(text) {
    const counts = {};
    let total = 0;
    const src = String(text || '');
    for (const f of FILLER_PATTERNS) {
      const m = src.match(f.regex);
      if (m && m.length > 0) {
        counts[f.label] = m.length;
        total += m.length;
      }
    }
    return { total, breakdown: counts };
  }

  function mergeFillerCounts(transcriptText, geminiCounts) {
    const base = countFillers(transcriptText).breakdown;
    const merged = { ...base };
    if (geminiCounts && typeof geminiCounts === 'object') {
      for (const [rawKey, rawVal] of Object.entries(geminiCounts)) {
        const val = Number(rawVal) || 0;
        if (val <= 0) continue;
        const key = String(rawKey || '').trim().toLowerCase();
        if (!key) continue;
        const normKey = key === 'i mean' ? 'I mean' : key;
        merged[normKey] = Math.max(merged[normKey] || 0, val);
      }
    }
    const total = Object.values(merged).reduce((sum, v) => sum + (Number(v) || 0), 0);
    return { total, breakdown: merged };
  }

  function sanitizeSpokenSpeech(text) {
    let s = String(text || '');
    // Remove markdown headings, bold/italic markers, and bracketed/paren stage directions
    s = s.replace(/^\s*#{1,6}\s+/gm, '');
    s = s.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1').replace(/__([^_]+)__/g, '$1');
    s = s.replace(/\[(?:pause|beat|sigh|laughs?|applause|smile|smiles|clears throat|stage direction[^\]]*)\]/gi, ' ');
    s = s.replace(/\((?:pause|beat|sigh|laughs?|applause|softly|firmly|calmly)\)/gi, ' ');
    // Strip leaked structural/framework prefixes at start of string, newline, or after sentence punctuation
    const cueRegex = /(^|[\n.!?]\s+)(?:assertion|reasoning|evidence(?:\s*\/\s*example)?|example|link[\s-]*back|they said|but|because|therefore|scale|reversibility|probability|context|model|stance|rebuttal|weighing|clash\s*\d+|conclusion)\s*:\s*([a-zA-Z])/gi;
    s = s.replace(cueRegex, (_, lead, firstChar) => `${lead}${firstChar.toUpperCase()}`);
    // Collapse excess whitespace cleanly
    return s.replace(/\s+/g, ' ').trim();
  }

  function normalizeBallot(ballot, lineup) {
    if (!ballot || typeof ballot !== 'object') return ballot;
    const speakers = Array.isArray(ballot.speakers) ? ballot.speakers.map(sp => {
      const matter = Math.round(Math.max(0, Math.min(40, Number(sp.matter) || 0)));
      const method = Math.round(Math.max(0, Math.min(40, Number(sp.method) || 0)));
      const manner = Math.round(Math.max(0, Math.min(20, Number(sp.manner) || 0)));
      const total = matter + method + manner;
      const tbbt = sp.roleId === 'PM'
        ? { executed: true, na: true, note: 'Not applicable — Prime Minister speaks first before Opposition has spoken.' }
        : (sp.tbbt || { executed: false, note: '' });
      return { ...sp, matter, method, manner, total, tbbt };
    }) : [];

    const govSpeakers = speakers.filter(sp => SPEAKER_ROLES[sp.roleId]?.side === 'gov');
    const oppSpeakers = speakers.filter(sp => SPEAKER_ROLES[sp.roleId]?.side === 'opp');

    let govTeamScore = 0;
    let oppTeamScore = 0;
    if (govSpeakers.length && oppSpeakers.length && govSpeakers.length !== oppSpeakers.length) {
      govTeamScore = Math.round(govSpeakers.reduce((a, s) => a + s.total, 0) / govSpeakers.length);
      oppTeamScore = Math.round(oppSpeakers.reduce((a, s) => a + s.total, 0) / oppSpeakers.length);
    } else {
      govTeamScore = govSpeakers.reduce((a, s) => a + s.total, 0);
      oppTeamScore = oppSpeakers.reduce((a, s) => a + s.total, 0);
    }

    const winner = govTeamScore > oppTeamScore ? 'GOV' : (oppTeamScore > govTeamScore ? 'OPP' : 'TIE');
    return { ...ballot, speakers, govTeamScore, oppTeamScore, winner };
  }

  function detectUsedPhrases(transcript) {
    const src = String(transcript || '');
    const hits = [];
    if (!src.trim()) return hits;
    for (const p of PHRASE_BANK) {
      const m = src.match(p.matchRegex);
      if (m) {
        hits.push({
          id: p.id,
          phrase: p.text,
          category: p.category,
          arelTag: p.arelTag,
          snippet: m[0].trim().slice(0, 140)
        });
      }
    }
    return hits;
  }

  function detectVoicePoiDecline(text) {
    return /\b(?:no[,.\s]+thank\s+you|no[,.\s]+thanks|no[,.\s]+poi|decline\s+(?:the\s+)?poi)\b/i.test(String(text || ''));
  }

  function classifyPauseGap(gapSec, endedSentence) {
    if (gapSec >= 3.0) return 'awkward';
    if (endedSentence && gapSec >= 1.0 && gapSec <= 2.5) return 'deliberate';
    if (gapSec >= 1.0 && gapSec <= 2.5) return 'deliberate-mid';
    return 'minor';
  }

  async function blobToBase64(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const res = String(reader.result || '');
        const idx = res.indexOf(',');
        resolve(idx >= 0 ? res.slice(idx + 1) : res);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  function parseJsonLoose(text) {
    let clean = String(text || '').trim();
    clean = clean.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
    try {
      return JSON.parse(clean);
    } catch {
      const firstBrace = clean.indexOf('{');
      const lastBrace = clean.lastIndexOf('}');
      if (firstBrace >= 0 && lastBrace > firstBrace) {
        return JSON.parse(clean.slice(firstBrace, lastBrace + 1));
      }
      throw new Error('Could not parse JSON response from Gemini.');
    }
  }

  /* ==========================================================================
     4. GEMINI API CLIENT (NO HARDCODED KEYS · DIRECT REST CALL)
     ========================================================================== */

  const GeminiClient = {
    getApiKey() {
      try { return (localStorage.getItem(STORAGE_KEYS.API_KEY) || '').trim(); } catch { return ''; }
    },
    getModel() {
      try {
        const raw = localStorage.getItem(STORAGE_KEYS.MODEL);
        const normalized = normalizeModelName(raw);
        if (raw && raw.trim().replace(/^models\//i, '').toLowerCase() === 'gemini-2.5-flash') {
          localStorage.setItem(STORAGE_KEYS.MODEL, DEFAULT_MODEL);
        }
        return normalized;
      } catch {
        return DEFAULT_MODEL;
      }
    },
    saveSettings(key, model) {
      try {
        if (key) localStorage.setItem(STORAGE_KEYS.API_KEY, key.trim());
        else localStorage.removeItem(STORAGE_KEYS.API_KEY);
        localStorage.setItem(STORAGE_KEYS.MODEL, normalizeModelName(model));
      } catch { /* ignore storage errors */ }
    },
    hasKey() {
      return this.getApiKey().length > 10;
    },

    async call({ contents, systemInstruction, responseMimeType, temperature = 0.7, maxOutputTokens = 4096 }) {
      const key = this.getApiKey();
      const model = this.getModel();
      if (!key) throw new Error('No Gemini API key configured.');

      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`;
      const body = {
        contents,
        generationConfig: { temperature, maxOutputTokens }
      };
      if (systemInstruction) {
        body.systemInstruction = { parts: [{ text: systemInstruction }] };
      }
      if (responseMimeType) {
        body.generationConfig.responseMimeType = responseMimeType;
      }

      const resp = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        const msg = data?.error?.message || `HTTP ${resp.status} ${resp.statusText}`;
        throw new Error(msg);
      }

      const text = data?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '';
      if (!text) throw new Error('Empty response from Gemini API.');
      return text;
    },

    async testConnection() {
      const t0 = performance.now();
      const text = await this.call({
        contents: [{ role: 'user', parts: [{ text: 'Reply with exactly: ASPAR_READY' }] }],
        temperature: 0,
        maxOutputTokens: 20
      });
      const ms = Math.round(performance.now() - t0);
      return { ok: true, model: this.getModel(), latencyMs: ms, reply: text.trim() };
    },

    async generateMotion(category) {
      const catHint = category && category !== 'All' ? `Category focus: ${category}.` : 'Pick any engaging category (Education, AI/Tech, Social Media, Family/Culture, Economics, or Philippine/Asian context).';
      const prompt = `Generate 1 fresh, balanced, tournament-ready Asian Parliamentary (ASPAR) debate motion.
${catHint}
Start with "This House would", "This House believes", or "This House regrets". Return ONLY a JSON object: {"cat": "short category", "text": "motion text"}.`;
      const raw = await this.call({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        responseMimeType: 'application/json',
        temperature: 0.9,
        maxOutputTokens: 120
      });
      return parseJsonLoose(raw);
    },

    async generateAISpeech({ roleId, motion, difficulty, speakingMinutes, priorSpeeches }) {
      const role = SPEAKER_ROLES[roleId];
      const targetWords = Math.min(720, Math.max(130, Math.round(speakingMinutes * 108)));

      const diffInstructions = {
        hs: `DIFFICULTY: High School (Easy).
- Use clear, approachable English and straightforward AREL arguments.
- Intentionally weave 1 to 2 subtle, realistic logical fallacies (choose from: Slippery Slope, False Dilemma, Hasty Generalization) so the human debater has real opportunities to catch and rebut them.`,
        college: `DIFFICULTY: College (Normal).
- Deliver sharp T-B-B-T direct rebuttals against prior speakers, clear AREL constructive points, and strong S-R-P impact weighing.
- Avoid sloppy fallacies. Sound like a competitive varsity Asian Parliamentary debater.`,
        pro: `DIFFICULTY: Professional (Hard).
- Deliver ruthless clash, turn opponent arguments against them, tighten framing, preempt obvious counters, and execute surgical S-R-P weighing.
- Zero fluff, high rhetorical precision, lethal POIs.`
      }[difficulty] || '';

      const priorContext = priorSpeeches.length
        ? priorSpeeches.map(s => `--- ${SPEAKER_ROLES[s.roleId].name} (${SPEAKER_ROLES[s.roleId].side.toUpperCase()}) ---\n${s.transcript}`).join('\n\n')
        : '(First speaker of the debate — no prior speeches yet.)';

      const phraseSample = PHRASE_BANK.filter((_, i) => i % 2 === 0).slice(0, 10).map(p => `"${p.text}"`).join('; ');

      const sys = `You are a sharp, charismatic university debater speaking LIVE in an Asian Parliamentary (ASPAR) round — NOT reading a stiff essay.
Sound genuinely human:
- Use natural contractions ("don't", "can't", "that's", "here's", "we're", "it's", "won't").
- Mix short, punchy sentences with clear explanations so your pacing breathes naturally when read aloud.
- Talk directly to the judge and opponent using conversational rhetoric ("Look at what actually happens...", "Ask yourself honestly...", "Picture a student sitting in class...").
- Avoid robotic essay-speak like "My first constructive point is...", "Furthermore, studies consistently show...", or "In conclusion, therefore we proudly oppose."
Rules:
- Strictly use AREL (Assertion → Reasoning → Evidence/Example → Link Back) for constructive points.
- Strictly use T-B-B-T (They said → But → Because → Therefore) for rebuttals.
- Strictly use S-R-P (Scale → Reversibility → Probability) for weighing.
- NEVER soften the motion; defend your full side's burden.
- If role is GW or OW (Whip): ZERO new constructive arguments! Only 2-3 clashes + weighing.
- If role is OR or GR (Reply): Calm judge tone, NO new arguments, NO new examples, NO new rebuttals, NO POIs.
- Write naturally for spoken delivery (no markdown bullets, no asterisks, no stage directions, no headings inside speechText).
- NEVER include or speak structural labels or stage cues like 'Assertion:', 'Reasoning:', 'Evidence:', 'Link back:', 'Weighing:', 'Rebuttal:', 'Scale:', '[pause]', or markdown formatting. Use natural spoken transitions instead (e.g., 'And here is why that actually matters').`;

      const prompt = `Motion: "${motion}"
Your Role: ${role.name} (${role.shortName}) — Side: ${role.side.toUpperCase()}
Role Blueprint: ${role.blueprint} (${role.summary})
Golden Rule: ${role.goldenRule}
Target Length: ~${targetWords} words (for a ${speakingMinutes}-minute speech).
${diffInstructions}

Prior Speeches in this Round:
${priorContext}

Naturally incorporate 2 to 3 phrases adapted from this list: ${phraseSample}.

Return STRICT JSON only:
{
  "speechText": "Full spoken speech in clean paragraphs, no markdown.",
  "plannedPois": [
    "One sharp 1-sentence POI you would offer during the opponent's speech",
    "A second distinct 1-sentence POI"
  ]
}`;

      const raw = await this.call({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        systemInstruction: sys,
        responseMimeType: 'application/json',
        temperature: 0.78,
        maxOutputTokens: 2500
      });
      return parseJsonLoose(raw);
    },

    async respondToHumanPoi({ roleId, motion, difficulty, humanPoiText, currentSpeechExcerpt }) {
      const role = SPEAKER_ROLES[roleId];
      const prompt = `You are the ${role.name} (${role.side.toUpperCase()}) in an ASPAR debate (${difficulty} level).
Motion: "${motion}"
Your speech so far: "${currentSpeechExcerpt.slice(-450)}"
STOP your prepared script and focus directly on answering the exact Point of Information (POI) question the opponent just asked:
"${humanPoiText}"

Answer their exact question head-on in 2 to 3 crisp, direct spoken sentences (using T-B-B-T or S-R-P logic), then smoothly transition back to your case. No markdown.`;
      return this.call({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        temperature: 0.7,
        maxOutputTokens: 240
      });
    },

    async transcribeAndVerifyAudio({ audioBase64, mimeType, liveTranscript, clientPauseSummary, durationSec, roleName, motion }) {
      const prompt = `You are an expert Asian Parliamentary (ASPAR) debate transcriber specializing in Philippine English accents.
Motion: "${motion}"
Speaker Role: ${roleName}
Speech Duration: ${durationSec.toFixed(1)} seconds.

Important vocabulary & Philippine English terms to recognize accurately:
${PH_VOCAB_PROMPT}

Client browser live captions (use as cross-reference, fix misheard words/acronyms):
"${liveTranscript || '(empty)'}"

Client word-gap pause detection summary (background noise ignored):
${JSON.stringify(clientPauseSummary)}

Tasks:
1. Transcribe the attached audio accurately in clean English (preserve fillers like "um", "uh", "like", "well", "moving on", "you know", "basically", "actually" so we can count them accurately!).
2. Verify true spoken pauses vs background noise (fan, desk taps, clicks):
   - Count deliberate/rhetorical pauses (1.0s–2.5s at end of a sentence).
   - Count awkward hesitation blanks (>3.0s mid-sentence or between words).
   - Identify longest mid-sentence stall in seconds.
3. Compute accurate WPM based on transcribed word count and duration (${durationSec.toFixed(1)}s).
4. Note whether background noise was detected and ignored.

Return STRICT JSON only:
{
  "transcript": "...",
  "wpm": 140,
  "deliberatePauses": 2,
  "awkwardPauses": 0,
  "longestMidStallSec": 1.2,
  "fillerCounts": { "um": 1, "uh": 0 },
  "noiseNote": "Brief sentence confirming pauses vs background noise."
}`;
      const raw = await this.call({
        contents: [{
          role: 'user',
          parts: [
            { text: prompt },
            { inlineData: { mimeType: mimeType || 'audio/webm', data: audioBase64 } }
          ]
        }],
        responseMimeType: 'application/json',
        temperature: 0.15,
        maxOutputTokens: 3000
      });
      return parseJsonLoose(raw);
    },

    async adjudicateRound({ motion, lineup, speeches }) {
      const speechBlock = lineup.map(roleId => {
        const s = speeches[roleId];
        const r = SPEAKER_ROLES[roleId];
        const phrases = detectUsedPhrases(s?.transcript || '').map(p => `${p.id}: ${p.phrase}`);
        const ot = computeOvertimePenalty(s?.durationSec || 0, s?.allottedSec || 0);
        return `=== ${r.name} (${r.shortName} | ${r.side.toUpperCase()} | Blueprint: ${r.blueprint} | Controller: ${s?.controller || 'human'}) ===
Allotted: ${Math.round(s?.allottedSec || 0)}s | Duration: ${Math.round(s?.durationSec || 0)}s | Overtime: ${ot.overtimeSec}s (${ot.label}) | WPM: ${s?.wpm || 0} | Deliberate Pauses: ${s?.deliberatePauses || 0} | Awkward Blanks (>3s): ${s?.awkwardPauses || 0} | Longest Mid-Sentence Stall: ${(s?.longestMidStallSec || 0).toFixed(1)}s
Fillers: ${JSON.stringify(s?.fillerBreakdown || {})}
Detected Phrase Bank Hits: ${phrases.length ? phrases.join(' | ') : 'None'}
Transcript:
${s?.transcript || '(No transcript recorded)'}`;
      }).join('\n\n');

      const fallaciesStr = LOGICAL_FALLACIES.map(f => `- ${f.name}: ${f.desc}`).join('\n');

      const sys = `You are a chief Asian Parliamentary (ASPAR) adjudicator. Score fairly using the exact ASPAR rubric:
- Matter: /40 (logic, evidence, responsiveness, weighing)
- Method: /40 (structure, AREL, T-B-B-T, S-R-P, role fulfillment, motion loyalty, time management)
- Manner: /20 (clarity, WPM pacing, deliberate vs awkward pauses, filler control, persuasive tone)
- Total: /100 (sum of Matter + Method + Manner)

Role & Framework Rules to audit strictly:
- AREL: Assertion, Reasoning, Evidence/Example, Link Back
- T-B-B-T: They said, But, Because, Therefore
- S-R-P: Scale, Reversibility, Probability
- Whips (GW/OW): ZERO new constructive arguments allowed!
- Reply (OR/GR): Calm judge tone, NO new arguments/examples/rebuttals.
- Motion Loyalty: Flag if a speaker softened the motion or undercut their own side's burden.
- Prime Minister (PM) Opening Rule: Prime Minister speaks FIRST before Opposition. T-B-B-T rebuttal is NOT APPLICABLE to PM — set tbbt.na = true and never penalize PM for not rebutting Opposition.
- Strict Fallacy Precision: ONLY flag one of the 7 logical fallacies if the quote genuinely commits that exact textbook fallacy. NEVER label garbled transcription, mid-sentence restarts, unclear wording, or self-interruptions as a logical fallacy (for example, False Dilemma requires explicitly forcing an artificial either/or choice between two extremes when middle ground exists — do NOT label a muddled sentence as False Dilemma). If no clear textbook fallacy occurred, return an empty fallacies array [].
- Fair Motion Loyalty: Evaluate Motion Loyalty by the speaker's overall thesis and intended stance. Do NOT flag garbled phrasing, speech disfluencies, or explaining why current safeguards fail (e.g., kids bypassing age checks) as 'softening' or 'undercutting' the motion unless the speaker clearly and deliberately concedes the motion or defends the opposite side.
- Exact Arithmetic: Each speaker's total MUST equal matter + method + manner, and govTeamScore / oppTeamScore MUST equal the exact sum of each side's speaker totals.
- Overtime Grading Rule: Speakers receive a 15-second grace period after allotted time (0 penalty). Beyond 15s overtime, apply ONLY a small low-weight deduction inside Method (/40) (1 pt for 16-30s over, 2 pts for 31-60s over, max 3 pts for >60s over). Never let mild overtime outweigh superior Matter, arguments, rebuttals, or S-R-P weighing.
- Grade strictly on the spoken transcript and audio/delivery metrics provided. Private prep notes and flow notes are never graded.

Check for these EXACT 7 Logical Fallacies across ALL speeches:
${fallaciesStr}`;

      const prompt = `Motion: "${motion}"

Speeches:
${speechBlock}

Return STRICT JSON matching this schema:
{
  "winner": "GOV" | "OPP" | "TIE",
  "summaryRfd": "3-5 clear sentences explaining who won and why based on clash and weighing.",
  "govTeamScore": 0,
  "oppTeamScore": 0,
  "clashes": [
    { "title": "Clash 1 title", "winner": "GOV" | "OPP" | "EVEN", "summary": "1-2 sentences" }
  ],
  "fallacies": [
    { "speakerRole": "LO", "fallacy": "Slippery Slope", "quote": "short excerpt", "explanation": "why it is fallacious and how to counter it" }
  ],
  "speakers": [
    {
      "roleId": "PM",
      "matter": 30,
      "method": 30,
      "manner": 15,
      "total": 75,
      "arel": { "A": true, "R": true, "E": true, "L": true, "score": 8, "note": "brief note" },
      "tbbt": { "executed": true, "note": "brief note" },
      "srp": { "executed": true, "note": "brief note" },
      "roleCompliance": "brief check of blueprint & Whip/Reply rules",
      "motionLoyalty": { "loyal": true, "note": "brief check on whether they softened motion or undercut side" },
      "tips": ["Concrete tip 1", "Concrete tip 2", "Concrete tip 3"]
    }
  ]
}`;
      const raw = await this.call({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        systemInstruction: sys,
        responseMimeType: 'application/json',
        temperature: 0.35,
        maxOutputTokens: 4096
      });
      return parseJsonLoose(raw);
    }
  };

  /* ==========================================================================
     5. OFFLINE / NO-API FALLBACK ENGINE
     ========================================================================== */

  const OfflineEngine = {
    generateAISpeech({ roleId, motion, difficulty }) {
      const role = SPEAKER_ROLES[roleId];
      const isGov = role.side === 'gov';
      const stance = isGov ? 'strongly support' : 'firmly oppose';
      const diffLine = difficulty === 'hs'
        ? 'Think about it: if we fail to act right now, every single school in the country will completely collapse within a year. Either we pick our side today, or we accept total failure.'
        : difficulty === 'pro'
          ? 'Even if we give them their best-case scenario, they still lose because their mechanism ignores real-world incentives and shifts the cost onto the most vulnerable stakeholders.'
          : 'On paper, that sounds great. In real life, it falls apart the moment underfunded institutions try to enforce it without proper support.';

      const bodyByBlueprint = {
        'C-M-A': `Let's be honest about what's actually happening here. Today we are debating: ${motion}. On Government, we ${stance} this motion and frame this round around practical fairness and long-term outcomes for everyday people. First, our core Assertion: our side directly solves the root problem instead of patching symptoms. The Reasoning is simple: when policy aligns with how people actually behave, incentives shift toward healthier habits. Consider how public schools and local barangays have repeatedly seen better results with clear, enforceable standards. And here's why that actually matters: better daily outcomes accumulate into permanent gains for students and families. Second, our side protects the most vulnerable communities who cannot afford private alternatives. That alone is enough to win this round.`,
        'S-R-A': `The real question in this round isn't what looks ideal in a textbook; it's what actually works for ordinary families. On Opposition, we ${stance} this motion and defend a targeted, realistic alternative instead of a blunt one-size-fits-all policy. ${diffLine} They said their side automatically fixes the problem. But in reality, it pushes the harm underground. Because when enforcement fails in provincial and under-resourced communities, everyday citizens pay the price. Therefore, their promised benefit disappears. Furthermore, our first constructive argument shows why proportional reform preserves trust while protecting families from irreversible downsides. Notice the difference in scale: they focus on rare ideal scenarios, while we protect daily stability. At the end of the day, that's the only thing that matters.`,
        'R-R-A': `Now that we've dealt with the opening speeches, let's rebuild our side and push this debate forward. First, rebutting the opponent's last point: they said their plan is simple and harmless. But that sounds logical until you look at how people actually behave. Because people respond to real constraints and budgets, the unintended backlash cancels out the supposed gain. Therefore, their core case weakens significantly. Rebuilding our first speaker's foundation, our core mechanism remains untouched. Beyond that, let me add a crucial new argument on stakeholder fairness. When we examine working-class households and local public institutions, our side delivers lasting protection without imposing heavy burdens. You can always fix minor implementation issues later, but you can't undo long-term damage to public trust.`,
        'C-W': `Let's zoom out for a second and bring this whole debate down to two clear clashes. On the first clash, which side actually solves the real-world problem? ${diffLine} Even if their claim is true, it still doesn't solve the deeper structural root cause we proved earlier. On the second clash, who bears the cost when reality gets messy? Weighing strictly on S-R-P: on scale, our side protects far more people in their everyday lives. On reversibility, minor adjustments can always be fixed later, while their downside creates hard-to-undo harm. On probability, our mechanism happens reliably today, whereas theirs relies on ideal assumptions. Because our impacts clearly outweigh theirs on every metric, our side takes this round.`,
        'W-W': `If you step back as an adjudicator and look at today's round calmly, two decisive clashes determined the ballot. First, on practicality and real-world incentives, our side consistently explained how people and institutions actually behave rather than relying on wishful thinking. Second, on weighing using scale, reversibility, and probability, our impacts reach far more people every day and avoid permanent harm. We don't need a perfect world for our side to work, just a realistic one. Thank you, judge.`
      };

      const speechText = bodyByBlueprint[role.blueprint] || bodyByBlueprint['C-M-A'];
      const plannedPois = isGov
        ? [
            'How does your alternative actually protect the most vulnerable students today rather than promising slow reforms later?',
            'If your side admits the problem exists right now, why refuse to take decisive action under this motion?'
          ]
        : [
            'How do you enforce that realistically in underfunded public schools or provincial LGUs without extra budget?',
            'Even if your benefit happens for some people, why is it worth the irreversible harm to working-class families?'
          ];
      return { speechText, plannedPois, offline: true };
    },

    adjudicateRound({ motion, lineup, speeches }) {
      const fallacyPatterns = [
        { name: 'Slippery Slope', regex: /(?:completely collapse|inevitably lead to|before you know it|total chaos|destroy everything)/i },
        { name: 'False Dilemma', regex: /(?:either we .{3,45} or|only two choices|no middle ground)/i },
        { name: 'Hasty Generalization', regex: /(?:every single (?:student|school|person|parent)|all teenagers always|everyone knows that)/i },
        { name: 'False Cause', regex: /(?:caused by .{2,35} just because|ever since .{2,35} everything)/i }
      ];

      const speakers = [];
      const fallacies = [];
      let govSum = 0;
      let oppSum = 0;

      for (const roleId of lineup) {
        const r = SPEAKER_ROLES[roleId];
        const s = speeches[roleId] || { transcript: '', wpm: 0, deliberatePauses: 0, awkwardPauses: 0, longestMidStallSec: 0, fillerCount: 0, durationSec: 0 };
        const t = String(s.transcript || '');
        const wc = countWords(t);
        const low = t.toLowerCase();

        const hasA = /\b(claim|point|first|second|assert|believe|question is|real question|argue)\b/.test(low) || wc >= 25;
        const hasR = /\b(because|reason|why|if you buy|incentive|leads to|results in|therefore|logic)\b/.test(low);
        const hasE = /\b(for example|instance|study|school|philippines|deped|barangay|family|evidence|data|case|real world|like when)\b/.test(low);
        const hasL = /\b(matter|matters|link|win this round|only thing|impact|scale|outweigh|that's why|this shows|motion)\b/.test(low);
        const hasTbbt = /\b(they said|opponent|government argued|opposition argued|but in reality|however|even if|their point)\b/.test(low);
        const hasSrp = /\b(scale|revers|undo|probabil|likely|more people|permanent|outweigh|bigger picture)\b/.test(low);
        const phrases = detectUsedPhrases(t);

        const arelHits = [hasA, hasR, hasE, hasL].filter(Boolean).length;

        let matter = 22 + Math.min(10, Math.floor(wc / 35)) + arelHits * 1.2 + (roleId === 'PM' ? 1 : (hasTbbt ? 2 : 0)) + (hasSrp ? 2 : 0);
        let method = 22 + arelHits * 2.2 + Math.min(6, phrases.length * 1.5) + (roleId === 'PM' ? 1 : (hasTbbt ? 2 : 0)) + (hasSrp ? 2 : 0);
        let manner = 13;
        if (s.wpm >= 115 && s.wpm <= 170) manner += 3;
        else if (s.wpm > 0) manner += 1;
        manner += Math.min(2, s.deliberatePauses || 0);
        manner -= Math.min(4, (s.awkwardPauses || 0) * 1.2);
        manner -= Math.min(3, Math.floor((s.fillerCount || 0) / 3));

        const ot = computeOvertimePenalty(s.durationSec || 0, s.allottedSec || 0);
        if (wc < 15) { matter = 18; method = 18; manner = 10; }
        method -= ot.penalty;
        matter = Math.round(Math.max(15, Math.min(39, matter)));
        method = Math.round(Math.max(12, Math.min(39, method)));
        manner = Math.round(Math.max(8, Math.min(19, manner)));
        const total = matter + method + manner;

        if (r.side === 'gov') govSum += total;
        else oppSum += total;

        // Motion loyalty heuristic check
        const softened = /\b(only sometimes|maybe not ban|compromise slightly|we don't actually support|partial ban instead)\b/i.test(t) && r.side === 'gov';

        // Heuristic fallacy scan
        for (const fp of fallacyPatterns) {
          const m = t.match(fp.regex);
          if (m) {
            fallacies.push({
              speakerRole: roleId,
              fallacy: fp.name,
              quote: m[0],
              explanation: `Heuristic cue detected for ${fp.name}. Check with Gemini API for full contextual analysis.`
            });
          }
        }

        const tips = [];
        if (!hasE) tips.push('Add a concrete real-world Evidence/Example ("E" in AREL) — e.g., a DepEd, school, or everyday family scenario.');
        if (!hasSrp) tips.push('Close clashes with explicit S-R-P weighing (Scale, Reversibility, Probability) so the judge knows why your impact matters more.');
        if ((s.awkwardPauses || 0) > 0) tips.push(`Reduce mid-sentence stalls (>3s). Glance at your Top 3 Corner Phrases when blanking out instead of stopping.`);
        if (phrases.length < 2) tips.push('Drop 2–3 natural lines from the 32-Phrase Bank (e.g., "And here\'s why that actually matters.") to sharpen signposting.');
        if (tips.length < 3) tips.push('Maintain your optimal pace (~130–160 WPM) and use deliberate 1.0–2.5s pauses right after completing key sentences.');
        while (tips.length > 3) tips.pop();

        speakers.push({
          roleId,
          matter, method, manner, total,
          arel: {
            A: hasA, R: hasR, E: hasE, L: hasL,
            score: Math.round(arelHits * 2.5),
            note: `Offline heuristic detected ${arelHits}/4 AREL elements.`
          },
          tbbt: roleId === 'PM'
            ? { executed: true, na: true, note: 'Not applicable — Prime Minister speaks first before Opposition has spoken.' }
            : {
                executed: hasTbbt,
                note: hasTbbt ? 'Signposted direct rebuttal cues detected.' : 'Add explicit "They said → But → Because → Therefore" framing.'
              },
          srp: {
            executed: hasSrp,
            note: hasSrp ? 'Impact weighing language detected.' : 'Explicitly compare Scale, Reversibility, and Probability.'
          },
          roleCompliance: `Blueprint ${r.blueprint}. ${r.isReply ? 'Reply check: keep calm judge tone and zero new arguments.' : (r.id === 'GW' || r.id === 'OW' ? 'Whip check: ensure zero new constructive arguments.' : 'Match constructive vs. rebuttal balance.')}`,
          motionLoyalty: {
            loyal: !softened,
            note: softened ? 'Warning: phrase detected that may soften the motion burden. Defend the full motion!' : 'No obvious motion-softening cues detected.'
          },
          tips
        });
      }

      const winner = govSum > oppSum ? 'GOV' : (oppSum > govSum ? 'OPP' : 'TIE');
      return {
        offline: true,
        winner,
        govTeamScore: govSum,
        oppTeamScore: oppSum,
        summaryRfd: `Offline Heuristic Verdict on "${motion}": ${winner === 'TIE' ? 'Both sides scored evenly.' : `${winner === 'GOV' ? 'Government' : 'Opposition'} wins (${Math.max(govSum, oppSum)} vs. ${Math.min(govSum, oppSum)}).`} This score evaluates transcript length, AREL/T-B-B-T/S-R-P cues, Phrase Bank hits, pacing (WPM), pauses, and fillers. Connect a Gemini API key in API Settings for full substantive adjudication.`,
        clashes: [
          { title: 'Structure & Phrase Signposting', winner, summary: 'Compared AREL completeness, T-B-B-T clash markers, and S-R-P weighing cues.' },
          { title: 'Delivery & Pause Control', winner: 'EVEN', summary: 'Measured speaking speed, deliberate sentence-end pauses, and awkward blanks (>3s).' }
        ],
        fallacies,
        speakers
      };
    }
  };

  /* ==========================================================================
     6. WEB AUDIO BELL CHIMES & SPEECH-BAND MIC LEVEL METER (300–3400 Hz)
     ========================================================================== */

  const BellEngine = {
    ctx: null,
    ensureCtx() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    },
    chimeOne(delay = 0) {
      if (state.bellMuted) return;
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const freqs = [1046.5, 2093, 3136]; // crisp brass desk-bell harmonics
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now);
        const amp = idx === 0 ? 0.22 : (idx === 1 ? 0.08 : 0.04);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(amp, now + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 1.2);
      });
    },
    ring(count = 1) {
      for (let i = 0; i < count; i++) this.chimeOne(i * 0.28);
    }
  };

  const SpeechBandMeter = {
    audioCtx: null,
    analyser: null,
    source: null,
    rafId: null,
    start(stream) {
      this.stop();
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC || !stream) return;
      try {
        this.audioCtx = new AC();
        this.analyser = this.audioCtx.createAnalyser();
        this.analyser.fftSize = 1024;
        this.analyser.smoothingTimeConstant = 0.7;
        this.source = this.audioCtx.createMediaStreamSource(stream);
        this.source.connect(this.analyser);

        const data = new Uint8Array(this.analyser.frequencyBinCount);
        const nyquist = this.audioCtx.sampleRate / 2;
        const binHz = nyquist / data.length;
        const lowBin = Math.max(1, Math.floor(300 / binHz));
        const highBin = Math.min(data.length - 1, Math.ceil(3400 / binHz));

        const tick = () => {
          if (!this.analyser) return;
          this.analyser.getByteFrequencyData(data);
          let sum = 0;
          let count = 0;
          for (let i = lowBin; i <= highBin; i++) {
            sum += data[i];
            count++;
          }
          const avg = count ? sum / count : 0;
          const pct = Math.min(100, Math.round((avg / 140) * 100));
          const fill = $('mic-meter-fill');
          if (fill) fill.style.width = `${pct}%`;
          this.rafId = requestAnimationFrame(tick);
        };
        tick();
      } catch { /* ignore audio context restriction */ }
    },
    stop() {
      if (this.rafId) { cancelAnimationFrame(this.rafId); this.rafId = null; }
      try { this.source?.disconnect(); } catch {}
      try { this.audioCtx?.close(); } catch {}
      this.audioCtx = null;
      this.analyser = null;
      this.source = null;
      const fill = $('mic-meter-fill');
      if (fill) fill.style.width = '0%';
    }
  };

  /* ==========================================================================
     7. LIVE SPEECH CAPTURE + NOISE-SMART WORD-GAP PAUSE TRACKING
     ========================================================================== */

  const SpeechCaptureEngine = {
    recognition: null,
    mediaRecorder: null,
    stream: null,
    chunks: [],
    active: false,
    lang: 'en-PH',
    didFallbackLang: false,

    getSpeechRecognitionCtor() {
      return window.SpeechRecognition || window.webkitSpeechRecognition || null;
    },

    async start() {
      if (this.active) return;
      this.active = true;
      this.chunks = [];
      state.humanActive = true;
      state.audioBlob = null;
      state.humanFinalTranscript = '';
      state.humanInterimTranscript = '';
      state.lastWordTimestamp = performance.now();
      state.lastWordCount = 0;
      state.lastResultEndedSentence = false;
      state.pauseEvents = [];
      state.longestMidStallSec = 0;
      state.currentGapRecorded = false;
      this.didFallbackLang = false;
      this.lang = 'en-PH';

      const pill = $('recognition-status-pill');

      // 1. Start Microphone Stream + MediaRecorder + Speech-Band Meter
      try {
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
          this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          SpeechBandMeter.start(this.stream);

          const mimeOpts = ['audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus', 'audio/ogg'];
          const supported = mimeOpts.find(m => window.MediaRecorder && MediaRecorder.isTypeSupported(m));
          try {
            this.mediaRecorder = new MediaRecorder(this.stream, supported ? { mimeType: supported, audioBitsPerSecond: 32000 } : undefined);
            state.audioMimeType = supported ? supported.split(';')[0] : 'audio/webm';
            this.mediaRecorder.ondataavailable = (e) => {
              if (e.data && e.data.size > 0) this.chunks.push(e.data);
            };
            this.mediaRecorder.start(1000);
          } catch {
            this.mediaRecorder = null;
          }
        }
      } catch (err) {
        showToast('Microphone access unavailable — you can still type in Manual Transcript Fallback.', 'warn', 4500);
        if (pill) { pill.textContent = 'No Mic · Manual fallback'; pill.classList.remove('listening'); }
      }

      // 2. Start Web Speech Recognition (en-PH with fallback to en-US)
      this.startRecognition();
      this.startPauseHudLoop();
    },

    startRecognition() {
      const SR = this.getSpeechRecognitionCtor();
      const pill = $('recognition-status-pill');
      if (!SR) {
        if (pill) { pill.textContent = 'No Web Speech API · Use manual fallback'; pill.classList.remove('listening'); }
        showToast('Browser does not support live SpeechRecognition. Audio recording & manual fallback still active.', 'warn');
        return;
      }
      try {
        const rec = new SR();
        rec.continuous = true;
        rec.interimResults = true;
        rec.lang = this.lang;

        rec.onstart = () => {
          if (pill) {
            pill.textContent = `Listening · ${this.lang}`;
            pill.classList.add('listening');
          }
        };

        rec.onresult = (event) => {
          if (!this.active || state.speechPaused) return;
          let interim = '';
          let newFinalAdded = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const txt = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
              newFinalAdded += txt + ' ';
            } else {
              interim += txt;
            }
          }

          const combinedNow = (state.humanFinalTranscript + ' ' + newFinalAdded + ' ' + interim).trim();
          const newWc = countWords(combinedNow);

          // Pause detection STRICTLY measures gap between RECOGNIZED SPOKEN WORDS (never mic volume!)
          if (newWc > state.lastWordCount) {
            const now = performance.now();
            if (state.lastWordTimestamp && state.lastWordCount > 0) {
              const gapSec = (now - state.lastWordTimestamp) / 1000;
              if (gapSec >= 1.0) {
                const kind = classifyPauseGap(gapSec, state.lastResultEndedSentence);
                if (kind === 'awkward') {
                  state.pauseEvents.push({ gapSec, type: 'awkward' });
                  if (gapSec > state.longestMidStallSec) state.longestMidStallSec = gapSec;
                  if (newFinalAdded || state.humanFinalTranscript) {
                    state.humanFinalTranscript += ` [[AWK:${gapSec.toFixed(1)}s]] `;
                  }
                } else if (kind === 'deliberate') {
                  state.pauseEvents.push({ gapSec, type: 'deliberate' });
                  if (newFinalAdded || state.humanFinalTranscript) {
                    state.humanFinalTranscript += ` [[DELIB:${gapSec.toFixed(1)}s]] `;
                  }
                }
              }
            }
            state.lastWordTimestamp = now;
            state.lastWordCount = newWc;
            state.currentGapRecorded = false;
          }

          if (newFinalAdded) {
            state.humanFinalTranscript = (state.humanFinalTranscript + ' ' + newFinalAdded).replace(/\s+/g, ' ').trim();
            state.lastResultEndedSentence = /[.!?]\s*$/.test(newFinalAdded.trim()) || newFinalAdded.trim().length > 18;
          }
          state.humanInterimTranscript = interim;
          renderLiveSubtitles();

          // Hands-free voice decline while a POI offer popup is pending
          const freshChunk = (newFinalAdded + ' ' + interim).trim();
          if (state.poiOfferPending && detectVoicePoiDecline(freshChunk)) {
            declineIncomingPoi(true);
          }
        };

        rec.onerror = (e) => {
          if (e.error === 'language-not-supported' && !this.didFallbackLang) {
            this.didFallbackLang = true;
            this.lang = 'en-US';
            showToast('en-PH unavailable on this device; switched live captions to en-US.', 'warn');
            return;
          }
          if (e.error === 'not-allowed') {
            showToast('Mic permission denied. Enable microphone or use Manual Transcript input.', 'err');
            this.active = false;
          }
        };

        rec.onend = () => {
          if (this.active && !state.speechPaused && (!state.poiActive || state.poiOfferPending)) {
            // Chrome auto-stops continuous recognition periodically; restart cleanly
            setTimeout(() => {
              if (this.active && !state.speechPaused && (!state.poiActive || state.poiOfferPending)) this.startRecognition();
            }, 180);
          }
        };

        this.recognition = rec;
        rec.start();
      } catch {
        if (pill) { pill.textContent = 'Recognition error'; pill.classList.remove('listening'); }
      }
    },

    pauseRecognition() {
      try { this.recognition?.stop(); } catch {}
      try { if (this.mediaRecorder?.state === 'recording') this.mediaRecorder.pause(); } catch {}
    },

    resumeRecognition() {
      state.lastWordTimestamp = performance.now();
      try { if (this.mediaRecorder?.state === 'paused') this.mediaRecorder.resume(); } catch {}
      if (this.active) this.startRecognition();
    },

    startPauseHudLoop() {
      if (state.pauseHudInterval) clearInterval(state.pauseHudInterval);
      state.pauseHudInterval = setInterval(() => {
        if (!this.active || state.speechPaused || state.poiActive) return;
        const now = performance.now();
        const gapSec = state.lastWordTimestamp ? Math.max(0, (now - state.lastWordTimestamp) / 1000) : 0;
        const gapEl = $('hud-word-gap');
        if (gapEl) {
          gapEl.textContent = `${gapSec.toFixed(1)}s`;
          gapEl.style.color = gapSec > 3.0 ? '#fca5a5' : (gapSec >= 1.0 && gapSec <= 2.5 ? '#6ee7b7' : '');
        }
        const delib = state.pauseEvents.filter(p => p.type === 'deliberate').length;
        const awk = state.pauseEvents.filter(p => p.type === 'awkward').length;
        $('hud-deliberate-count').textContent = String(delib);
        $('hud-awkward-count').textContent = String(awk);

        const cleanText = stripPauseMarkers(state.humanFinalTranscript + ' ' + state.humanInterimTranscript);
        const wc = countWords(cleanText);
        $('hud-word-count').textContent = `${wc} words`;
        const wpm = state.speechElapsedSec >= 5 ? Math.round((wc / state.speechElapsedSec) * 60) : 0;
        $('hud-live-wpm').textContent = String(wpm);
      }, 200);
    },

    async stop() {
      this.active = false;
      state.humanActive = false;
      if (state.pauseHudInterval) { clearInterval(state.pauseHudInterval); state.pauseHudInterval = null; }
      try { this.recognition?.stop(); } catch {}
      this.recognition = null;
      SpeechBandMeter.stop();

      const pill = $('recognition-status-pill');
      if (pill) { pill.textContent = 'Stopped'; pill.classList.remove('listening'); }

      let finalBlob = null;
      if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
        finalBlob = await new Promise((resolve) => {
          this.mediaRecorder.onstop = () => {
            const b = this.chunks.length ? new Blob(this.chunks, { type: state.audioMimeType || 'audio/webm' }) : null;
            resolve(b);
          };
          try { this.mediaRecorder.stop(); } catch { resolve(null); }
        });
      }
      this.mediaRecorder = null;

      if (this.stream) {
        this.stream.getTracks().forEach(t => t.stop());
        this.stream = null;
      }

      state.audioBlob = finalBlob;
      return {
        audioBlob: finalBlob,
        liveTranscript: stripPauseMarkers(state.humanFinalTranscript + ' ' + state.humanInterimTranscript)
      };
    }
  };

  function stripPauseMarkers(text) {
    return String(text || '')
      .replace(/\[\[(?:AWK|DELIB):[^\]]+\]\]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function renderLiveSubtitles() {
    const box = $('live-subtitles');
    if (!box) return;
    if (!state.humanFinalTranscript && !state.humanInterimTranscript) {
      box.innerHTML = '<span class="placeholder-text">Listening for your voice... (background fan or desk noise is ignored for pause detection).</span>';
      return;
    }
    const safeFinal = escapeHtml(state.humanFinalTranscript)
      .replace(/\[\[DELIB:([^\]]+)\]\]/g, '<span class="pause-tag-delib" title="Deliberate rhetorical pause">⏸ $1</span>')
      .replace(/\[\[AWK:([^\]]+)\]\]/g, '<span class="pause-tag-awkward" title="Awkward hesitation blank (&gt;3s)">⚠ $1</span>');
    const safeInterim = state.humanInterimTranscript ? ` <span class="interim-text">${escapeHtml(state.humanInterimTranscript)}</span>` : '';
    box.innerHTML = safeFinal + safeInterim;
    box.scrollTop = box.scrollHeight;
  }

  /* ==========================================================================
     8. AI VOICE DELIVERY (SEQUENTIAL SPEECHSYNTHESIS — NO CHROME STALL BUG)
     ========================================================================== */

  const SpeechSynthEngine = {
    voices: [],
    runId: 0,
    onSentenceCallback: null,
    onCompleteCallback: null,

    loadVoices() {
      if (!('speechSynthesis' in window)) return;
      const list = speechSynthesis.getVoices() || [];
      this.voices = list;
      const sel = $('ai-voice-select');
      if (!sel) return;
      const prev = state.aiVoiceUri || sel.value;
      const eng = list.filter(v => /^en/i.test(v.lang));
      const sorted = [...eng.sort((a, b) => {
        const score = (v) => v.lang.toLowerCase().includes('en-ph') ? 0 : (v.lang.toLowerCase().includes('en-us') ? 1 : 2);
        return score(a) - score(b);
      }), ...list.filter(v => !/^en/i.test(v.lang))];

      sel.innerHTML = '<option value="">Default English Voice</option>' + sorted.map(v =>
        `<option value="${escapeHtml(v.voiceURI)}">${escapeHtml(v.name)} (${escapeHtml(v.lang)})</option>`
      ).join('');
      if (prev && sorted.some(v => v.voiceURI === prev)) sel.value = prev;
    },

    findVoice(uri) {
      if (uri) {
        const exact = this.voices.find(v => v.voiceURI === uri);
        if (exact) return exact;
      }
      return this.voices.find(v => /en[-_]ph/i.test(v.lang))
        || this.voices.find(v => /en[-_]us/i.test(v.lang))
        || this.voices.find(v => /^en/i.test(v.lang))
        || null;
    },

    stop() {
      this.runId++;
      if ('speechSynthesis' in window) {
        try { speechSynthesis.cancel(); } catch {}
      }
      state.aiIsPlaying = false;
      $('ai-sound-wave')?.classList.remove('playing');
    },

    speakOne(text, rate = state.aiRate) {
      return new Promise((resolve) => {
        if (!('speechSynthesis' in window) || !text.trim()) {
          setTimeout(resolve, 400);
          return;
        }
        try { speechSynthesis.cancel(); } catch {}
        const u = new SpeechSynthesisUtterance(text);
        const v = this.findVoice(state.aiVoiceUri);
        if (v) u.voice = v;
        u.rate = Math.max(0.7, Math.min(1.8, Number(rate) || 1.0));
        u.onend = () => resolve();
        u.onerror = () => resolve();
        speechSynthesis.speak(u);
      });
    },

    playSentences(sentences, startIdx = 0, { onSentence, onComplete } = {}) {
      this.stop();
      const myRun = this.runId;
      this.onSentenceCallback = onSentence || null;
      this.onCompleteCallback = onComplete || null;
      state.aiIsPlaying = true;
      state.aiIsPaused = false;
      $('ai-sound-wave')?.classList.add('playing');

      const step = (idx) => {
        if (myRun !== this.runId) return;
        if (idx >= sentences.length) {
          state.aiIsPlaying = false;
          $('ai-sound-wave')?.classList.remove('playing');
          if (this.onCompleteCallback) this.onCompleteCallback();
          return;
        }
        state.aiCurrentSentenceIdx = idx;
        if (this.onSentenceCallback) this.onSentenceCallback(idx);

        if (!('speechSynthesis' in window)) {
          setTimeout(() => step(idx + 1), Math.max(1800, sentences[idx].length * 42));
          return;
        }

        const u = new SpeechSynthesisUtterance(sentences[idx]);
        const v = this.findVoice(state.aiVoiceUri);
        if (v) u.voice = v;
        u.rate = Math.max(0.7, Math.min(1.8, Number(state.aiRate) || 1.0));
        u.onend = () => {
          if (myRun === this.runId) step(idx + 1);
        };
        u.onerror = () => {
          if (myRun === this.runId) step(idx + 1);
        };
        speechSynthesis.speak(u);
      };

      step(startIdx);
    }
  };

  /* Local Neural TTS Engine (kokoro-js — same engine as Perchance Text-to-Audiobook, Adam default) */
  const KokoroEngine = {
    tts: null,
    loadPromise: null,
    loading: false,
    failed: false,
    currentAudio: null,
    runId: 0,
    activeChunkUrls: new Map(),

    setStatus(msg) {
      const s1 = $('kokoro-status-text');
      if (s1) s1.textContent = msg;
      const s2 = $('prep-preload-status');
      if (s2 && state.view === 'prep') {
        s2.textContent = msg;
        s2.classList.remove('hidden');
      }
    },

    async ensureLoaded(onStatus) {
      if (this.tts) return this.tts;
      if (this.failed) return null;
      if (this.loadPromise) return this.loadPromise;

      const report = (m) => {
        this.setStatus(m);
        if (onStatus) onStatus(m);
      };

      this.loading = true;
      const voiceLabel = KOKORO_VOICE_LABELS[state.kokoroVoice] || state.kokoroVoice;
      report(`Loading local neural voice (${voiceLabel})… first download caches in browser.`);

      this.loadPromise = (async () => {
        try {
          const mod = await import(KOKORO_CDN_URL);
          const KokoroTTS = mod?.KokoroTTS;
          if (!KokoroTTS) throw new Error('KokoroTTS export not found');

          const hasWebGpu = typeof navigator !== 'undefined' && 'gpu' in navigator;
          if (hasWebGpu) {
            try {
              report(`Initializing ${voiceLabel} on WebGPU…`);
              this.tts = await KokoroTTS.from_pretrained(KOKORO_MODEL_ID, { dtype: 'q8', device: 'webgpu' });
            } catch {
              report(`WebGPU unavailable — loading ${voiceLabel} on WASM (CPU)…`);
              this.tts = await KokoroTTS.from_pretrained(KOKORO_MODEL_ID, { dtype: 'q8', device: 'wasm' });
            }
          } else {
            report(`Loading ${voiceLabel} locally (WASM)…`);
            this.tts = await KokoroTTS.from_pretrained(KOKORO_MODEL_ID, { dtype: 'q8', device: 'wasm' });
          }

          this.loading = false;
          report(`✓ ${voiceLabel} neural voice ready (cached locally — works offline too!).`);
          return this.tts;
        } catch (err) {
          this.loading = false;
          this.failed = true;
          this.loadPromise = null;
          report(`Neural voice unavailable (${err?.message || 'offline'}) — using browser SpeechSynthesis fallback.`);
          return null;
        }
      })();

      return this.loadPromise;
    },

    async generateChunkUrl(text, voice) {
      const tts = await this.ensureLoaded();
      if (!tts) return null;
      const clean = String(text || '').trim();
      if (!clean) return null;
      const audio = await tts.generate(clean, { voice: voice || state.kokoroVoice || 'am_adam', speed: 1.0 });
      const blob = audio.toBlob();
      return URL.createObjectURL(blob);
    },

    setPlaybackRate(rate) {
      if (this.currentAudio) {
        this.currentAudio.playbackRate = Math.max(0.7, Math.min(1.8, Number(rate) || 1.0));
      }
    },

    revokeUrlMap(map) {
      if (!map || typeof URL === 'undefined' || !URL.revokeObjectURL) return;
      for (const val of map.values()) {
        if (typeof val === 'string' && val.startsWith('blob:')) {
          try { URL.revokeObjectURL(val); } catch {}
        }
      }
    },

    stop() {
      this.runId++;
      if (this.currentAudio) {
        try { this.currentAudio.pause(); this.currentAudio.currentTime = 0; } catch {}
        this.currentAudio = null;
      }
      state.aiIsPlaying = false;
      $('ai-sound-wave')?.classList.remove('playing');
    },

    async speakOne(text, rate = state.aiRate) {
      if (!String(text || '').trim()) return;
      this.stop();
      const myRun = this.runId;
      if (!this.tts) {
        // Fall back immediately to browser speech if Kokoro isn't warmed yet so POIs feel snappy
        return SpeechSynthEngine.speakOne(text, rate);
      }
      try {
        const url = await this.generateChunkUrl(text, state.kokoroVoice);
        if (!url || myRun !== this.runId) return;
        await new Promise((resolve) => {
          const el = new Audio(url);
          el.playbackRate = Math.max(0.7, Math.min(1.8, Number(rate) || 1.0));
          this.currentAudio = el;
          el.onended = () => { try { URL.revokeObjectURL(url); } catch {} resolve(); };
          el.onerror = () => { try { URL.revokeObjectURL(url); } catch {} resolve(); };
          el.play().catch(() => resolve());
        });
      } catch {
        return SpeechSynthEngine.speakOne(text, rate);
      }
    },

    async playSentences(sentences, startIdx = 0, { onSentence, onComplete, pregenUrls } = {}) {
      this.stop();
      const myRun = this.runId;
      const tts = await this.ensureLoaded();
      if (!tts || myRun !== this.runId) {
        if (!tts && myRun === this.runId) {
          showToast('Neural voice unavailable — switched to browser SpeechSynthesis.', 'warn', 3500);
          SpeechSynthEngine.playSentences(sentences, startIdx, { onSentence, onComplete });
        }
        return;
      }

      state.aiIsPlaying = true;
      state.aiIsPaused = false;
      $('ai-sound-wave')?.classList.add('playing');

      const cache = new Map();
      if (pregenUrls && pregenUrls instanceof Map) {
        for (const [k, v] of pregenUrls.entries()) {
          if (v) cache.set(k, Promise.resolve(v));
        }
      }

      const getChunk = (i) => {
        if (i < 0 || i >= sentences.length) return Promise.resolve(null);
        if (!cache.has(i)) {
          cache.set(i, this.generateChunkUrl(sentences[i], state.kokoroVoice).catch(() => null));
        }
        return cache.get(i);
      };

      const step = async (idx) => {
        if (myRun !== this.runId) return;
        if (idx >= sentences.length) {
          state.aiIsPlaying = false;
          $('ai-sound-wave')?.classList.remove('playing');
          if (onComplete) onComplete();
          return;
        }

        // Look-ahead synthesize next 2 chunks in background while current plays
        getChunk(idx + 1);
        getChunk(idx + 2);

        const url = await getChunk(idx);
        if (myRun !== this.runId) return;
        state.aiCurrentSentenceIdx = idx;
        if (onSentence) onSentence(idx);

        if (!url) {
          step(idx + 1);
          return;
        }

        await new Promise((resolve) => {
          const el = new Audio(url);
          el.playbackRate = Math.max(0.7, Math.min(1.8, Number(state.aiRate) || 1.0));
          this.currentAudio = el;
          el.onended = () => resolve();
          el.onerror = () => resolve();
          el.play().catch(() => resolve());
        });

        if (myRun === this.runId) step(idx + 1);
      };

      step(startIdx);
    }
  };

  /* Unified AI Voice Facade */
  const VoiceEngine = {
    stop() {
      KokoroEngine.stop();
      SpeechSynthEngine.stop();
    },
    setRate(rate) {
      KokoroEngine.setPlaybackRate(rate);
    },
    speakOne(text, rate = state.aiRate) {
      if (state.ttsEngine === 'kokoro' && KokoroEngine.tts && !KokoroEngine.failed) {
        return KokoroEngine.speakOne(text, rate);
      }
      return SpeechSynthEngine.speakOne(text, rate);
    },
    playSentences(sentences, startIdx = 0, opts = {}) {
      if (state.ttsEngine === 'kokoro' && !KokoroEngine.failed) {
        return KokoroEngine.playSentences(sentences, startIdx, opts);
      }
      return SpeechSynthEngine.playSentences(sentences, startIdx, opts);
    }
  };

  /* ==========================================================================
     9. UI NAVIGATION & SETUP VIEW
     ========================================================================== */

  function switchView(viewName) {
    state.view = viewName;
    ['setup', 'prep', 'chamber', 'ended', 'adjudication'].forEach(v => {
      const el = $(`view-${v}`);
      if (el) el.classList.toggle('hidden', v !== viewName);
      if (el) el.classList.toggle('active', v === viewName);
    });
    const labels = { setup: 'Setup', prep: 'Prep Room', chamber: 'Live Chamber', ended: 'Debate Ended', adjudication: 'Adjudication' };
    $('nav-stage-pill').textContent = labels[viewName] || 'Setup';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateApiStatusUI() {
    const has = GeminiClient.hasKey();
    const btn = $('btn-open-api-modal');
    const lbl = $('api-status-label');
    const banner = $('setup-offline-banner');
    btn.classList.toggle('online', has);
    btn.classList.toggle('offline', !has);
    lbl.textContent = has ? `Gemini · ${GeminiClient.getModel()}` : 'Offline / No API Key';
    if (banner) banner.classList.toggle('hidden', has);
  }

  function renderMotionsDropdown() {
    const cat = state.motionCategory;
    const filtered = cat === 'All' ? MOTIONS_BANK : MOTIONS_BANK.filter(m => m.cat === cat);
    const sel = $('motion-select');
    sel.innerHTML = filtered.map((m, i) => `<option value="${escapeHtml(m.text)}">[${escapeHtml(m.cat)}] ${escapeHtml(m.text)}</option>`).join('');
    $('motion-count').textContent = String(filtered.length);

    if (filtered.some(m => m.text === state.selectedMotion)) {
      sel.value = state.selectedMotion;
    } else if (filtered.length > 0) {
      state.selectedMotion = filtered[0].text;
      sel.value = filtered[0].text;
    }
    updateMotionPreview();
  }

  function updateMotionPreview() {
    const custom = $('custom-motion-input').value.trim();
    const catEl = $('selected-motion-cat');
    const txtEl = $('selected-motion-text');
    if (custom) {
      catEl.textContent = 'Custom Motion';
      txtEl.innerHTML = formatMotionHeadline(custom);
    } else {
      const m = MOTIONS_BANK.find(x => x.text === state.selectedMotion) || MOTIONS_BANK[0];
      catEl.textContent = m.cat;
      txtEl.innerHTML = formatMotionHeadline(m.text);
    }
  }

  function formatMotionHeadline(motionText) {
    const safe = escapeHtml(motionText);
    return safe.replace(/^(This House (?:would|believes|regrets|prefers)(?: that)?\s+)(.+)$/i,
      (_, prefix, rest) => `${prefix}<span class="motion-accent">${rest}</span>`
    );
  }

  function updateArenaSummary() {
    const order = buildLineupOrder(state.selectedSeats);
    const govRoles = order.filter(id => SPEAKER_ROLES[id].side === 'gov');
    const oppRoles = order.filter(id => SPEAKER_ROLES[id].side === 'opp');
    const diffLabel = { hs: 'High School', college: 'College', pro: 'Pro' }[state.difficulty] || 'College';

    const describeSide = (roles, side) => {
      if (!roles.length) return { name: 'No seat selected', sub: 'Open Advanced to choose' };
      const first = SPEAKER_ROLES[roles[0]];
      const names = roles.map(r => SPEAKER_ROLES[r].shortName).join(' · ');
      if (state.mode === 'pvp') {
        const pName = side === 'gov' ? ($('input-pvp-gov')?.value.trim() || state.pvpNames.gov) : ($('input-pvp-opp')?.value.trim() || state.pvpNames.opp);
        return { name: pName, sub: `${names} · ${first.blueprint}` };
      }
      const hasHuman = roles.some(r => getSeatController(r) === 'human');
      const hasAi = roles.some(r => getSeatController(r) === 'ai');
      const tag = hasHuman && hasAi ? 'Mixed' : (hasAi ? `AI · ${diffLabel}` : 'You');
      return { name: `${names} (${tag})`, sub: `${side === 'gov' ? 'Defends Motion' : 'Opposes Motion'} · ${first.blueprint}` };
    };

    const g = describeSide(govRoles, 'gov');
    const o = describeSide(oppRoles, 'opp');
    if ($('matchup-gov-summary')) $('matchup-gov-summary').textContent = g.name;
    if ($('matchup-gov-sub')) $('matchup-gov-sub').textContent = g.sub;
    if ($('matchup-opp-summary')) $('matchup-opp-summary').textContent = o.name;
    if ($('matchup-opp-sub')) $('matchup-opp-sub').textContent = o.sub;

    const s = state.selectedSeats;
    let presetName = 'Custom';
    if (s.PM && s.LO && !s.DPM && !s.DLO && !s.GW && !s.OW && !s.REPLY) presetName = '1v1 Duel';
    else if (s.PM && s.LO && s.DPM && s.DLO && !s.GW && !s.OW && !s.REPLY) presetName = '2v2';
    else if (s.PM && s.LO && s.DPM && s.DLO && s.GW && s.OW && s.REPLY) presetName = '3v3 ASPAR';

    if ($('matchup-format-pill')) {
      $('matchup-format-pill').textContent = `${state.mode === 'pvp' ? '2-Player' : 'Solo vs. AI'} · ${presetName}`;
    }
    if ($('summary-order-pill')) {
      $('summary-order-pill').textContent = order.length ? `Order: ${order.join(' → ')}` : 'Order: None';
    }
    if ($('summary-timers-pill')) {
      const pm = Number($('input-prep-mins')?.value ?? state.prepMinutes);
      const sm = Number($('input-speak-mins')?.value ?? state.speakMinutes);
      const rm = Number($('input-reply-mins')?.value ?? state.replyMinutes);
      const cd = Math.max(0, Number($('input-poi-cooldown')?.value ?? state.poiCooldownSec));
      $('summary-timers-pill').textContent = `Prep ${pm}m · Speak ${sm}m${s.REPLY ? ` · Reply ${rm}m` : ''} · POI CD ${cd}s`;
    }
    if ($('summary-ai-pill')) {
      const hideSubs = Boolean($('toggle-hide-ai-subs')?.checked ?? state.hideAiSubs);
      const voiceTag = state.ttsEngine === 'kokoro'
        ? (KOKORO_VOICE_LABELS[state.kokoroVoice] || 'Adam')
        : 'Browser TTS';
      $('summary-ai-pill').textContent = state.mode === 'pvp'
        ? 'Pass-and-Play Mode'
        : `AI: ${diffLabel} · ${voiceTag} · ${hideSubs ? 'Listening' : 'Subs On'}`;
    }
    if ($('summary-phrases-pill')) {
      const allow = $('toggle-allow-phrases') ? $('toggle-allow-phrases').checked : state.allowPhraseBank;
      $('summary-phrases-pill').textContent = allow ? 'Phrase Bank: On' : 'Strict Mode (No Phrase Bank)';
    }
  }

  function renderLineupUI() {
    const seats = ['PM', 'DPM', 'GW', 'LO', 'DLO', 'OW'];
    seats.forEach(roleId => {
      const cb = $(`seat-${roleId}`);
      const row = document.querySelector(`.seat-row[data-role="${roleId}"]`);
      const ctrlBtn = $(`ctrl-${roleId}`);
      if (cb) cb.checked = Boolean(state.selectedSeats[roleId]);
      if (row) row.classList.toggle('disabled', !state.selectedSeats[roleId]);
      if (ctrlBtn) {
        const isPvp = state.mode === 'pvp';
        ctrlBtn.classList.toggle('hidden', isPvp);
        const ctrl = getSeatController(roleId);
        ctrlBtn.textContent = ctrl === 'ai' ? 'AI' : 'Human';
        ctrlBtn.classList.toggle('is-ai', ctrl === 'ai');
        ctrlBtn.classList.toggle('is-human', ctrl === 'human');
      }
    });

    $('seat-REPLY').checked = Boolean(state.selectedSeats.REPLY);
    $('reply-ctrl-row').classList.toggle('hidden', !state.selectedSeats.REPLY || state.mode === 'pvp');
    ['OR', 'GR'].forEach(r => {
      const b = $(`ctrl-${r}`);
      if (!b) return;
      const ctrl = getSeatController(r);
      b.textContent = ctrl === 'ai' ? 'AI' : 'Human';
      b.classList.toggle('is-ai', ctrl === 'ai');
      b.classList.toggle('is-human', ctrl === 'human');
    });

    $('btn-swap-sides').classList.toggle('hidden', state.mode === 'pvp');
    $('ai-config-card').classList.toggle('hidden', state.mode === 'pvp');
    $('pvp-names-row').classList.toggle('hidden', state.mode !== 'pvp');

    // Preset highlight
    const s = state.selectedSeats;
    const is1v1 = s.PM && s.LO && !s.DPM && !s.DLO && !s.GW && !s.OW && !s.REPLY;
    const is2v2 = s.PM && s.LO && s.DPM && s.DLO && !s.GW && !s.OW && !s.REPLY;
    const is3v3 = s.PM && s.LO && s.DPM && s.DLO && s.GW && s.OW && s.REPLY;
    $('btn-preset-1v1').classList.toggle('active', is1v1);
    $('btn-preset-2v2').classList.toggle('active', is2v2);
    $('btn-preset-3v3').classList.toggle('active', is3v3);

    // Speaking order preview
    const order = buildLineupOrder(s);
    const prev = $('speaking-order-preview');
    if (order.length === 0) {
      prev.innerHTML = '<span class="muted small">Select at least one speaker seat.</span>';
      return;
    }
    prev.innerHTML = order.map((roleId, i) => {
      const r = SPEAKER_ROLES[roleId];
      const ctrl = state.mode === 'pvp' ? (r.side === 'gov' ? 'P1' : 'P2') : (getSeatController(roleId) === 'ai' ? 'AI' : 'You');
      const arrow = i < order.length - 1 ? '<span class="order-arrow">→</span>' : '';
      return `<span class="order-chip ${r.side}">${i + 1}. ${r.shortName} (${ctrl})</span>${arrow}`;
    }).join('');
    updateArenaSummary();
  }

  function updatePoiRulePreview() {
    const speakMins = Math.max(1, Number($('input-speak-mins').value) || 5);
    const replyMins = Math.max(1, Number($('input-reply-mins').value) || 3);
    const prot = computeProtectedSeconds(speakMins, false);
    const rule = speakMins >= 7 ? '1 min rule (≥7m speech)' : '15% auto-scaled rule (<7m speech)';
    $('poi-rule-preview').innerHTML = `<strong>${speakMins}-min substantive speeches:</strong> Protected first &amp; last <strong>${fmtTime(prot)}</strong> (${rule}). Open POIs: ${fmtTime(prot)} → ${fmtTime(speakMins * 60 - prot)}.<br/><strong>${replyMins}-min Reply speeches:</strong> 100% Protected (no POIs).`;
    updateArenaSummary();
  }

  function initPrepNotesForLineup() {
    state.prepNotes = {};
    state.lineup.forEach(roleId => {
      state.prepNotes[roleId] = { top3: ['', '', ''], html: '', fontSize: '16px' };
    });
  }

  function getActiveMotion() {
    const custom = $('custom-motion-input').value.trim();
    return custom || state.selectedMotion || MOTIONS_BANK[0].text;
  }

  function startRound({ skipPrep = false } = {}) {
    const order = buildLineupOrder(state.selectedSeats);
    if (order.length < 1) {
      showToast('Please select at least 1 speaker seat.', 'warn');
      return;
    }
    state.mode = document.querySelector('.mode-card.selected')?.dataset.mode || state.mode;
    state.pvpNames.gov = $('input-pvp-gov').value.trim() || 'Player 1 (Gov)';
    state.pvpNames.opp = $('input-pvp-opp').value.trim() || 'Player 2 (Opp)';
    state.prepMinutes = Math.max(0, Number($('input-prep-mins').value) || 0);
    state.speakMinutes = Math.max(1, Number($('input-speak-mins').value) || 5);
    state.replyMinutes = Math.max(1, Number($('input-reply-mins').value) || 3);
    state.poiCooldownSec = Math.max(0, Number($('input-poi-cooldown')?.value ?? 5) || 0);
    state.hideAiSubs = $('toggle-hide-ai-subs').checked;
    state.allowPhraseBank = $('toggle-allow-phrases') ? $('toggle-allow-phrases').checked : true;
    state.aiRate = Number($('ai-rate-slider').value) || 1.0;
    state.aiVoiceUri = $('ai-voice-select').value || '';
    state.ttsEngine = $('ai-tts-engine')?.value || 'kokoro';
    state.kokoroVoice = $('kokoro-voice-select')?.value || 'am_adam';
    if (state.pregenAi?.audioUrls) KokoroEngine.revokeUrlMap(state.pregenAi.audioUrls);
    state.pregenAi = null;

    state.roundMotion = getActiveMotion();
    state.lineup = order;
    state.activeTurnIndex = 0;
    state.speeches = {};
    state.liveFlowNotesHtml = '';
    if ($('chamber-flow-board')) $('chamber-flow-board').innerHTML = '';
    initPrepNotesForLineup();

    if (skipPrep || state.prepMinutes === 0) {
      enterChamber();
    } else {
      enterPrepRoom();
    }
  }

  /* ==========================================================================
     10. PREP ROOM & PHRASE BANK DRAWER
     ========================================================================== */

  let prepPhraseFilter = 'All';
  let chamberPhraseFilter = 'All';

  const PHRASE_FILTERS = ['All', 'Starter 6', 'Framing', 'Rebuttal', 'Weighing', 'Transitions', 'Opening', 'Pivots', 'Closing', 'Fill-in-the-Blank', 'Pure Phrase'];

  function renderPhraseFilterChips(containerId, activeFilter, onPick) {
    const c = $(containerId);
    if (!c) return;
    c.innerHTML = PHRASE_FILTERS.map(f =>
      `<button type="button" class="p-chip ${f === activeFilter ? 'active' : ''}" data-filter="${escapeHtml(f)}">${escapeHtml(f)}</button>`
    ).join('');
    c.querySelectorAll('.p-chip').forEach(btn => {
      btn.addEventListener('click', () => onPick(btn.dataset.filter));
    });
  }

  function filterPhrases(filter, query) {
    const q = String(query || '').trim().toLowerCase();
    return PHRASE_BANK.filter(p => {
      const okFilter = filter === 'All'
        || (filter === 'Starter 6' && p.starter6)
        || p.category === filter
        || p.section === filter;
      const okQuery = !q || p.text.toLowerCase().includes(q) || p.hint.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
      return okFilter && okQuery;
    });
  }

  function renderPhraseList(containerId, filter, query, onInsert) {
    const list = filterPhrases(filter, query);
    const c = $(containerId);
    if (!c) return;
    if (list.length === 0) {
      c.innerHTML = '<div class="muted small">No matching phrases.</div>';
      return;
    }
    c.innerHTML = list.map(p => `
      <div class="phrase-item" data-pid="${p.id}" title="Click to insert this phrase">
        <div class="phrase-item-top">
          <span class="phrase-cat">${escapeHtml(p.category)}${p.starter6 ? ' · ★' : ''}</span>
          <span class="phrase-arel">${escapeHtml(p.arelTag)}</span>
        </div>
        <div class="phrase-text">${escapeHtml(p.text)}</div>
        <div class="phrase-hint">${escapeHtml(p.hint)}</div>
        <div class="phrase-example">“${escapeHtml(p.example)}”</div>
      </div>
    `).join('');
    c.querySelectorAll('.phrase-item').forEach(el => {
      el.addEventListener('click', () => {
        const phrase = PHRASE_BANK.find(x => x.id === el.dataset.pid);
        if (phrase && onInsert) onInsert(phrase);
      });
    });
  }

  function applyPhraseBankVisibility() {
    const allow = Boolean(state.allowPhraseBank);
    $('btn-prep-phrases')?.classList.toggle('hidden', !allow);
    $('prep-top3-box')?.classList.toggle('hidden', !allow);
    $('prep-phrase-drawer')?.classList.toggle('hidden', !allow);
    $('prep-layout')?.classList.toggle('drawer-collapsed', !allow);
    $('btn-chamber-phrases')?.classList.toggle('hidden', !allow);
    $('tab-drawer-phrases')?.classList.toggle('hidden', !allow);
    if (!allow) {
      $('drawer-phrases-pane')?.classList.add('hidden');
      $('drawer-notes-pane')?.classList.remove('hidden');
    }
  }

  function setPrepInputsLocked(locked) {
    state.prepLocked = Boolean(locked);
    const prepView = $('view-prep');
    if (prepView) {
      prepView.querySelectorAll('textarea, input, select').forEach(el => {
        el.disabled = state.prepLocked;
      });
    }
    const board = $('prep-note-board');
    if (board) {
      board.contentEditable = state.prepLocked ? 'false' : 'true';
      board.classList.toggle('is-locked', state.prepLocked);
    }
    document.querySelectorAll('#prep-editor-toolbar .toolbar-btn').forEach(btn => {
      btn.disabled = state.prepLocked;
    });
    ['btn-prep-toggle', 'btn-prep-plus1', 'btn-prep-fill-starter', 'btn-prep-insert-bp', 'btn-prep-to-chamber'].forEach(id => {
      const btn = $(id);
      if (btn) btn.disabled = state.prepLocked;
    });
  }

  function enterPrepRoom() {
    switchView('prep');
    $('prep-motion-display').textContent = state.roundMotion;
    $('prep-timeup-banner')?.classList.add('hidden');
    const humanRoles = state.lineup.filter(r => getSeatController(r) === 'human');
    const tabRoles = humanRoles.length ? humanRoles : state.lineup;
    state.activePrepRole = tabRoles[0];

    renderPrepTabs(tabRoles);
    renderPrepRolePad(state.activePrepRole);
    applyPhraseBankVisibility();
    setPrepInputsLocked(false);
    if (state.allowPhraseBank) refreshPrepPhrases();
    preloadDuringPrep();

    // Start prep countdown
    stopPrepTimer();
    state.prepRemainingSec = state.prepMinutes * 60;
    state.prepRunning = true;
    $('btn-prep-toggle').textContent = 'Pause';
    updatePrepClockDisplay();
    state.prepInterval = setInterval(() => {
      if (!state.prepRunning) return;
      state.prepRemainingSec = Math.max(0, state.prepRemainingSec - 1);
      updatePrepClockDisplay();
      if (state.prepRemainingSec === 60) showToast('1 minute of Prep Time left!', 'warn');
      if (state.prepRemainingSec <= 0) {
        stopPrepTimer();
        BellEngine.ring(2);
        setPrepInputsLocked(true);
        $('prep-timeup-banner')?.classList.remove('hidden');
        showToast('Prep Time Up — Entering Chamber...', 'warn', 2200);
        state.prepAutoEnterTimer = setTimeout(() => {
          state.prepAutoEnterTimer = null;
          enterChamber();
        }, 1000);
      }
    }, 1000);
  }

  async function preloadDuringPrep() {
    const pill = $('prep-preload-status');
    const hasAi = state.mode === 'solo' && state.lineup.some(id => getSeatController(id) === 'ai');
    if (!hasAi) {
      pill?.classList.add('hidden');
      return;
    }

    const voiceLabel = KOKORO_VOICE_LABELS[state.kokoroVoice] || state.kokoroVoice;
    // 1. Warm up Kokoro neural model in background
    if (state.ttsEngine === 'kokoro' && !KokoroEngine.failed) {
      if (pill) { pill.textContent = `Warming up ${voiceLabel} neural voice in background…`; pill.classList.remove('hidden'); }
      await KokoroEngine.ensureLoaded((msg) => {
        if (pill && state.view === 'prep') pill.textContent = msg;
      });
    }

    // 2. Pre-generate opening speaker ONLY if seat 0 is AI (never pre-generate rebuttal seats!)
    if (!shouldPregenerateAiSeat(state.lineup, 0, getSeatController)) return;
    const roleId = state.lineup[0];
    const motion = state.roundMotion;
    const difficulty = state.difficulty;

    if (pill && state.view === 'prep') {
      pill.textContent = `Pre-generating opening AI ${SPEAKER_ROLES[roleId].shortName} speech…`;
      pill.classList.remove('hidden');
    }

    let result;
    if (GeminiClient.hasKey()) {
      try {
        result = await GeminiClient.generateAISpeech({
          roleId, motion, difficulty,
          speakingMinutes: SPEAKER_ROLES[roleId].isReply ? state.replyMinutes : state.speakMinutes,
          priorSpeeches: []
        });
      } catch {
        result = OfflineEngine.generateAISpeech({ roleId, motion, difficulty });
      }
    } else {
      result = OfflineEngine.generateAISpeech({ roleId, motion, difficulty });
    }

    const speechText = sanitizeSpokenSpeech(result.speechText || '');
    const sentences = splitSentences(speechText);
    const audioUrls = new Map();
    state.pregenAi = {
      roleId, motion, difficulty,
      speechText,
      plannedPois: Array.isArray(result.plannedPois) ? result.plannedPois : [],
      sentences,
      audioUrls
    };

    // Pre-synthesize first 3 sentence chunks so opening playback starts instantaneously
    if (state.ttsEngine === 'kokoro' && KokoroEngine.tts && sentences.length) {
      const preCount = Math.min(3, sentences.length);
      for (let i = 0; i < preCount; i++) {
        if (state.view !== 'prep' && state.view !== 'chamber') break;
        if (state.pregenAi?.motion !== motion) break;
        try {
          const url = await KokoroEngine.generateChunkUrl(sentences[i], state.kokoroVoice);
          if (url) audioUrls.set(i, url);
        } catch { break; }
      }
    }
    if (pill && state.view === 'prep') {
      pill.textContent = `✓ Opening AI ${SPEAKER_ROLES[roleId].shortName} & ${voiceLabel} voice ready!`;
    }
  }

  function refreshPrepPhrases() {
    renderPhraseFilterChips('prep-phrase-filters', prepPhraseFilter, (f) => {
      prepPhraseFilter = f;
      refreshPrepPhrases();
    });
    renderPhraseList('prep-phrase-list', prepPhraseFilter, $('prep-phrase-search').value, (phrase) => {
      const target = state.lastFocusedNoteEl;
      if (state.prepLocked) return;
      if (target && target.isContentEditable && document.body.contains(target) && target.closest('#view-prep')) {
        target.focus();
        try {
          document.execCommand('insertText', false, phrase.text + ' ');
        } catch {
          target.innerHTML += escapeHtml(phrase.text) + ' ';
        }
        target.dispatchEvent(new Event('input', { bubbles: true }));
        showToast(`Inserted ${phrase.id} into notes.`, 'ok', 1800);
      } else if (target && 'value' in target && document.body.contains(target) && target.closest('#view-prep')) {
        const start = target.selectionStart ?? target.value.length;
        const end = target.selectionEnd ?? target.value.length;
        const insert = (start > 0 && target.value[start - 1] !== ' ' && target.value[start - 1] !== '\n' ? ' ' : '') + phrase.text + ' ';
        target.value = target.value.slice(0, start) + insert + target.value.slice(end);
        target.dispatchEvent(new Event('input', { bubbles: true }));
        target.focus();
        showToast(`Inserted ${phrase.id} into notes.`, 'ok', 1800);
      } else {
        const board = $('prep-note-board');
        if (board && !state.prepLocked) {
          board.innerHTML += (board.innerHTML ? '<br/>' : '') + escapeHtml(phrase.text) + ' ';
          board.dispatchEvent(new Event('input', { bubbles: true }));
          showToast(`Inserted ${phrase.id} into notes.`, 'ok', 1800);
        } else {
          navigator.clipboard?.writeText(phrase.text).catch(() => {});
          showToast(`Copied phrase: "${phrase.text}"`, 'ok', 2200);
        }
      }
    });
  }

  function updatePrepClockDisplay() {
    const el = $('prep-timer-display');
    el.textContent = fmtTime(state.prepRemainingSec);
    el.style.color = state.prepRemainingSec <= 60 ? '#fca5a5' : (state.prepRemainingSec <= 120 ? '#fcd34d' : '');
  }

  function stopPrepTimer() {
    state.prepRunning = false;
    if (state.prepInterval) { clearInterval(state.prepInterval); state.prepInterval = null; }
    if (state.prepAutoEnterTimer) { clearTimeout(state.prepAutoEnterTimer); state.prepAutoEnterTimer = null; }
  }

  function renderPrepTabs(tabRoles) {
    const tabs = $('prep-role-tabs');
    tabs.innerHTML = tabRoles.map(roleId => {
      const r = SPEAKER_ROLES[roleId];
      return `<button type="button" class="role-tab ${r.side} ${roleId === state.activePrepRole ? 'active' : ''}" data-role="${roleId}">${r.shortName} · ${r.blueprint}</button>`;
    }).join('');
    tabs.querySelectorAll('.role-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activePrepRole = btn.dataset.role;
        renderPrepTabs(tabRoles);
        renderPrepRolePad(state.activePrepRole);
      });
    });
  }

  function renderPrepRolePad(roleId) {
    const r = SPEAKER_ROLES[roleId];
    const notes = state.prepNotes[roleId] || { top3: ['', '', ''], html: '', fontSize: '16px' };
    state.prepNotes[roleId] = notes;

    $('prep-role-header').innerHTML = `
      <h3>${escapeHtml(r.name)} (${r.shortName}) <span class="bp-code">${escapeHtml(r.blueprint)}</span></h3>
      <div class="golden-rule-note"><strong>Golden Rule:</strong> ${escapeHtml(r.goldenRule)}</div>
    `;

    ['1', '2', '3'].forEach((n, idx) => {
      const inp = $(`prep-top3-${n}`);
      inp.value = notes.top3[idx] || '';
      inp.onfocus = () => { state.lastFocusedNoteEl = inp; };
      inp.oninput = () => { notes.top3[idx] = inp.value; };
    });

    const board = $('prep-note-board');
    if (board) {
      board.innerHTML = notes.html || '';
      board.style.fontSize = notes.fontSize || '16px';
      board.contentEditable = state.prepLocked ? 'false' : 'true';
      board.classList.toggle('is-locked', Boolean(state.prepLocked));
      board.onfocus = () => { state.lastFocusedNoteEl = board; };
      board.oninput = () => {
        notes.html = board.innerHTML === '<br>' ? '' : board.innerHTML;
      };
      state.lastFocusedNoteEl = board;
    }
    if ($('prep-font-size')) $('prep-font-size').value = notes.fontSize || '16px';
  }

  function syncChamberPrepBoard() {
    const sel = $('chamber-prep-role-select');
    const roleId = state.activeChamberPrepRole || state.lineup[0];
    if (!roleId) return;
    if (sel && sel.value !== roleId) sel.value = roleId;
    const notes = state.prepNotes[roleId] || { top3: ['', '', ''], html: '', fontSize: '16px' };
    state.prepNotes[roleId] = notes;
    const board = $('chamber-prep-board');
    if (board) {
      board.innerHTML = notes.html || '';
      board.style.fontSize = notes.fontSize || '15px';
    }
  }

  function switchChamberNoteTab(tab) {
    state.activeChamberNoteTab = tab;
    $('tab-chamber-prep')?.classList.toggle('active', tab === 'prep');
    $('tab-chamber-flow')?.classList.toggle('active', tab === 'flow');
    $('chamber-prep-role-wrap')?.classList.toggle('hidden', tab !== 'prep');
    $('chamber-prep-board')?.classList.toggle('hidden', tab !== 'prep');
    $('chamber-flow-board')?.classList.toggle('hidden', tab !== 'flow');
  }

  function getActiveChamberBoard() {
    return state.activeChamberNoteTab === 'flow' ? $('chamber-flow-board') : $('chamber-prep-board');
  }

  /* ==========================================================================
     11. LIVE DEBATE CHAMBER
     ========================================================================== */

  function enterChamber() {
    stopPrepTimer();
    setPrepInputsLocked(false);
    $('prep-timeup-banner')?.classList.add('hidden');
    $('prep-editor-card')?.classList.remove('board-expanded');
    $('chamber-notes-card')?.classList.remove('board-expanded');
    switchView('chamber');
    $('chamber-motion-display').textContent = state.roundMotion;
    $('chamber-ai-rate').value = String(state.aiRate);

    // Populate editable chamber prep role selector (prefer human roles)
    const humanRoles = state.lineup.filter(id => getSeatController(id) === 'human');
    const roleList = humanRoles.length ? humanRoles : state.lineup;
    const sel = $('chamber-prep-role-select');
    if (sel) {
      sel.innerHTML = roleList.map(id => `<option value="${id}">${SPEAKER_ROLES[id].name} (${id})</option>`).join('');
      state.activeChamberPrepRole = state.prepNotes[state.activePrepRole] && roleList.includes(state.activePrepRole)
        ? state.activePrepRole
        : roleList[0];
      sel.value = state.activeChamberPrepRole;
    }
    syncChamberPrepBoard();
    if ($('chamber-flow-board')) $('chamber-flow-board').innerHTML = state.liveFlowNotesHtml || '';
    switchChamberNoteTab('prep');

    applyPhraseBankVisibility();
    if (state.allowPhraseBank) refreshChamberPhrases();
    prepareTurn(0);
  }

  function refreshChamberPhrases() {
    renderPhraseFilterChips('chamber-phrase-filters', chamberPhraseFilter, (f) => {
      chamberPhraseFilter = f;
      refreshChamberPhrases();
    });
    renderPhraseList('chamber-phrase-list', chamberPhraseFilter, $('chamber-phrase-search').value, (phrase) => {
      navigator.clipboard?.writeText(phrase.text).catch(() => {});
      showToast(`Phrase ready: "${phrase.text}"`, 'ok', 2500);
    });
  }

  function renderStepper() {
    const c = $('speaker-stepper');
    c.innerHTML = state.lineup.map((roleId, i) => {
      const r = SPEAKER_ROLES[roleId];
      const cls = i < state.activeTurnIndex ? 'done' : (i === state.activeTurnIndex ? `active ${r.side}` : '');
      const icon = i < state.activeTurnIndex ? '✓ ' : '';
      return `<div class="step-pill ${cls}">${icon}${i + 1}. ${r.shortName}</div>`;
    }).join('');
  }

  function prepareTurn(idx) {
    cleanupTurnTimers();
    VoiceEngine.stop();
    closePoiModal();

    if (idx >= state.lineup.length) {
      enterDebateEnded();
      return;
    }

    state.activeTurnIndex = idx;
    const roleId = state.lineup[idx];
    const r = SPEAKER_ROLES[roleId];
    const ctrl = getSeatController(roleId);

    renderStepper();

    // Reset timer metadata
    const mins = r.isReply ? state.replyMinutes : state.speakMinutes;
    state.speechTotalSec = mins * 60;
    state.protectedSec = computeProtectedSeconds(mins, r.isReply);
    state.speechElapsedSec = 0;
    state.speechPaused = false;
    state.bellFlags = { openStart: false, finalProt: false, timeUp: false, graceEnd: false };

    // Populate Interstitial ("Pass device" for PvP or quick Ready curtain)
    const sideTag = $('interstitial-side-tag');
    sideTag.textContent = r.side === 'gov' ? 'Government (Proposition)' : 'Opposition';
    sideTag.className = `interstitial-side-tag ${r.side}`;

    if (state.mode === 'pvp') {
      $('interstitial-title').textContent = `Pass device to ${getSpeakerDisplayName(roleId)}`;
      $('interstitial-subtitle').textContent = `${r.name} · ${mins}-minute speech${r.isReply ? ' (Reply — No POIs)' : ''}`;
    } else if (ctrl === 'ai') {
      $('interstitial-title').textContent = `Up Next: AI ${r.name} (${r.shortName})`;
      $('interstitial-subtitle').textContent = `${mins}-minute speech · ${state.hideAiSubs ? 'Real-Round Listening Mode (Subtitles Hidden)' : 'Subtitles Visible'}`;
    } else {
      $('interstitial-title').textContent = `Your Turn: ${r.name} (${r.shortName})`;
      $('interstitial-subtitle').textContent = `${mins}-minute speech${r.isReply ? ' (Reply — No POIs)' : ` · Protected first & last ${fmtTime(state.protectedSec)}`}`;
    }

    $('interstitial-blueprint').innerHTML = `
      <div><strong>Blueprint:</strong> <span class="bp-code">${escapeHtml(r.blueprint)}</span> — ${escapeHtml(r.summary)}</div>
      <div class="muted small" style="margin-top:0.35rem;"><strong>Golden Rule:</strong> ${escapeHtml(r.goldenRule)}</div>
    `;

    $('turn-interstitial').classList.remove('hidden');
    $('chamber-stage').classList.add('hidden');
  }

  function beginActiveTurn() {
    $('turn-interstitial').classList.add('hidden');
    $('chamber-stage').classList.remove('hidden');

    const roleId = state.lineup[state.activeTurnIndex];
    const r = SPEAKER_ROLES[roleId];
    const ctrl = getSeatController(roleId);

    const badge = $('active-side-badge');
    badge.textContent = r.side === 'gov' ? 'GOV' : 'OPP';
    badge.className = `speaker-side-badge ${r.side}`;
    $('active-speaker-name').textContent = `${r.name} (${r.shortName})`;
    $('active-speaker-meta').textContent = `${ctrl === 'ai' ? `AI (${state.difficulty.toUpperCase()})` : (state.mode === 'pvp' ? getSpeakerDisplayName(roleId) : 'Human')} · Blueprint: ${r.blueprint}`;
    $('active-blueprint-pills').innerHTML = r.blueprintParts.map(p => `<span class="bp-pill">${escapeHtml(p)}</span>`).join('');

    // Setup timer bar segments
    const protPct = r.isReply ? 50 : Math.min(45, (state.protectedSec / state.speechTotalSec) * 100);
    const openPct = r.isReply ? 0 : Math.max(0, 100 - protPct * 2);
    $('zone-prot-start').style.width = `${protPct}%`;
    $('zone-open').style.width = `${openPct}%`;
    $('zone-prot-end').style.width = `${protPct}%`;
    $('speech-timer-total').textContent = `/ ${fmtTime(state.speechTotalSec)}`;
    $('timer-sub-info').textContent = r.isReply ? 'Reply Speech — No POIs allowed' : `Protected: first & last ${fmtTime(state.protectedSec)}`;
    updateSpeechTimerUI();

    if (ctrl === 'human') {
      $('human-speech-panel').classList.remove('hidden');
      $('ai-speech-panel').classList.add('hidden');
      $('btn-mic-start').disabled = false;
      $('btn-mic-start').textContent = 'Start Speaking (Mic)';
      $('btn-human-pause').disabled = true;
      $('btn-human-pause').textContent = 'Pause';
      $('btn-pvp-poi').classList.toggle('hidden', r.isReply);
      $('btn-pvp-poi').disabled = true;
      updatePoiButtonStates();
      $('manual-transcript-input').value = '';
      $('audio-processing-banner').classList.add('hidden');
      state.humanFinalTranscript = '';
      state.humanInterimTranscript = '';
      $('hud-word-gap').textContent = '0.0s';
      $('hud-deliberate-count').textContent = '0';
      $('hud-awkward-count').textContent = '0';
      $('hud-live-wpm').textContent = '0';
      $('hud-word-count').textContent = '0 words';
      renderLiveSubtitles();
      $('live-subtitles').innerHTML = '<span class="placeholder-text">Press "Start Speaking (Mic)" to start the timer, live en-PH subtitles, and noise-smart pause tracking.</span>';
    } else {
      $('human-speech-panel').classList.add('hidden');
      $('ai-speech-panel').classList.remove('hidden');
      startAITurn(roleId);
    }
  }

  function getTimerPhase() {
    const roleId = state.lineup[state.activeTurnIndex];
    const r = SPEAKER_ROLES[roleId];
    if (state.speechElapsedSec >= state.speechTotalSec) return 'overtime';
    if (r?.isReply) return 'protected';
    if (state.speechElapsedSec < state.protectedSec || state.speechElapsedSec >= state.speechTotalSec - state.protectedSec) {
      return 'protected';
    }
    return 'open';
  }

  function updateSpeechTimerUI() {
    const phase = getTimerPhase();
    const roleId = state.lineup[state.activeTurnIndex];
    const r = SPEAKER_ROLES[roleId];
    const box = $('speech-timer-box');
    box.className = `speech-timer-box phase-${phase}`;
    $('speech-timer-clock').textContent = fmtTime(state.speechElapsedSec);
    const pct = Math.min(100, (state.speechElapsedSec / Math.max(1, state.speechTotalSec)) * 100);
    $('timer-progress-head').style.width = `${pct}%`;

    const pill = $('timer-phase-pill');
    if (phase === 'overtime') pill.textContent = state.speechElapsedSec >= state.speechTotalSec + 15 ? 'OVERTIME — STOP SPEAKING' : 'TIME UP — GRACE PERIOD (15s)';
    else if (r?.isReply) pill.textContent = 'REPLY SPEECH — NO POIs';
    else if (phase === 'open') pill.textContent = 'OPEN FOR POIs';
    else pill.textContent = 'PROTECTED TIME — NO POIs';

    // Enable/disable POI buttons strictly during Open window and respect cooldown
    updatePoiButtonStates();
  }

  function updatePoiButtonStates() {
    const phase = getTimerPhase();
    const roleId = state.lineup[state.activeTurnIndex];
    const r = SPEAKER_ROLES[roleId];
    const isOpen = phase === 'open' && !r?.isReply;
    const cd = Math.max(0, Math.ceil(state.poiCooldownRemaining || 0));

    const pvpBtn = $('btn-pvp-poi');
    if (pvpBtn) {
      const readyLabel = state.mode === 'pvp' ? 'Offer POI (15s)' : 'Request AI POI (15s)';
      pvpBtn.textContent = cd > 0 ? `POI Cooldown (${cd}s)` : readyLabel;
      pvpBtn.disabled = !isOpen || state.poiActive || cd > 0 || (!state.humanActive && state.speechElapsedSec === 0);
    }

    const aiPoiBtn = $('btn-ai-raise-poi');
    if (aiPoiBtn) {
      aiPoiBtn.textContent = cd > 0 ? `POI Cooldown (${cd}s)` : 'Raise POI (15s)';
      aiPoiBtn.disabled = !isOpen || state.poiActive || !state.aiIsPlaying || cd > 0;
    }
  }

  function clearPoiCooldown() {
    if (state.poiCooldownInterval) {
      clearInterval(state.poiCooldownInterval);
      state.poiCooldownInterval = null;
    }
    state.poiCooldownRemaining = 0;
    updatePoiButtonStates();
  }

  function startPoiCooldown(customSec) {
    clearPoiCooldown();
    const sec = Math.max(0, Math.round(customSec ?? state.poiCooldownSec ?? 5));
    if (sec <= 0) return;
    state.poiCooldownRemaining = sec;
    updatePoiButtonStates();
    state.poiCooldownInterval = setInterval(() => {
      state.poiCooldownRemaining = Math.max(0, state.poiCooldownRemaining - 1);
      updatePoiButtonStates();
      if (state.poiCooldownRemaining <= 0) {
        clearInterval(state.poiCooldownInterval);
        state.poiCooldownInterval = null;
      }
    }, 1000);
  }

  function startSpeechClock() {
    if (state.speechTimerInterval) clearInterval(state.speechTimerInterval);
    state.speechTimerInterval = setInterval(() => {
      // Keep main clock running during a pending POI offer so speaker can say "No thank you" seamlessly
      if (state.speechPaused || (state.poiActive && !state.poiOfferPending)) return;
      state.speechElapsedSec++;
      updateSpeechTimerUI();

      const roleId = state.lineup[state.activeTurnIndex];
      const r = SPEAKER_ROLES[roleId];
      if (!r?.isReply) {
        if (!state.bellFlags.openStart && state.speechElapsedSec >= state.protectedSec) {
          state.bellFlags.openStart = true;
          BellEngine.ring(1);
          showToast('Open POI Time — 1 bell', 'warn', 2400);
        }
        if (!state.bellFlags.finalProt && state.speechElapsedSec >= state.speechTotalSec - state.protectedSec) {
          state.bellFlags.finalProt = true;
          BellEngine.ring(1);
          showToast('Final Protected Time — 1 bell', 'ok', 2400);
        }
      }
      if (!state.bellFlags.timeUp && state.speechElapsedSec >= state.speechTotalSec) {
        state.bellFlags.timeUp = true;
        BellEngine.ring(2);
        showToast('Time is up! — 2 bells (15s grace period)', 'err', 3500);
      }
      if (!state.bellFlags.graceEnd && state.speechElapsedSec >= state.speechTotalSec + 15) {
        state.bellFlags.graceEnd = true;
        BellEngine.ring(3);
        showToast('Grace period ended! — 3 bells', 'err', 3500);
      }
    }, 1000);
  }

  function cleanupTurnTimers() {
    if (state.speechTimerInterval) { clearInterval(state.speechTimerInterval); state.speechTimerInterval = null; }
    if (state.aiFinishAutoTimer) { clearTimeout(state.aiFinishAutoTimer); state.aiFinishAutoTimer = null; }
    clearPoiCooldown();
    state.aiScheduledPoiTimers.forEach(t => clearTimeout(t));
    state.aiScheduledPoiTimers = [];
  }

  /* ---- Human Turn Handlers ---- */
  async function startHumanSpeech() {
    BellEngine.ensureCtx();
    $('btn-mic-start').disabled = true;
    $('btn-mic-start').textContent = 'Recording Live...';
    $('btn-human-pause').disabled = false;
    state.speechPaused = false;
    startSpeechClock();
    await SpeechCaptureEngine.start();

    // Schedule contextual AI POIs during Open window if Solo vs. AI and not Reply
    const roleId = state.lineup[state.activeTurnIndex];
    const r = SPEAKER_ROLES[roleId];
    if (state.mode === 'solo' && !r.isReply) {
      scheduleAiPoisDuringHumanSpeech(roleId);
    }
  }

  function scheduleAiPoisDuringHumanSpeech(humanRoleId) {
    state.aiScheduledPoiTimers.forEach(t => clearTimeout(t));
    state.aiScheduledPoiTimers = [];

    const openStart = state.protectedSec;
    const openEnd = state.speechTotalSec - state.protectedSec;
    const openDur = openEnd - openStart;
    if (openDur < 20) return;

    const poiCount = state.difficulty === 'hs' ? 1 : 2;
    const fallbackPois = [
      `Excuse me, ${SPEAKER_ROLES[humanRoleId].shortName}: how does your case account for real-world enforcement costs in underfunded schools or LGUs?`,
      `Point of Information: even if we accept your ideal scenario, why wouldn't a smaller, targeted policy achieve the same benefit without the downside?`
    ];
    // Try to grab planned POI from last AI speech if available
    const prevAi = Object.values(state.speeches).reverse().find(s => s.controller === 'ai' && s.plannedPois?.length);
    const pool = prevAi ? prevAi.plannedPois : fallbackPois;

    const offsets = poiCount === 1
      ? [openStart + Math.round(openDur * 0.45)]
      : [openStart + Math.round(openDur * 0.3), openStart + Math.round(openDur * 0.72)];

    offsets.forEach((secMark, idx) => {
      const id = setTimeout(() => {
        if (!state.humanActive || state.speechPaused || state.poiActive) return;
        if (state.poiCooldownRemaining > 0) return;
        if (getTimerPhase() !== 'open') return;
        const poiText = pool[idx] || fallbackPois[idx];
        openIncomingPoiModal({
          fromLabel: `AI ${SPEAKER_ROLES[humanRoleId].side === 'gov' ? 'Opposition' : 'Government'}`,
          poiText,
          speakIt: true
        });
      }, secMark * 1000);
      state.aiScheduledPoiTimers.push(id);
    });
  }

  function toggleHumanPause() {
    state.speechPaused = !state.speechPaused;
    $('btn-human-pause').textContent = state.speechPaused ? 'Resume' : 'Pause';
    if (state.speechPaused) SpeechCaptureEngine.pauseRecognition();
    else SpeechCaptureEngine.resumeRecognition();
  }

  async function finishHumanSpeech() {
    cleanupTurnTimers();
    const roleId = state.lineup[state.activeTurnIndex];
    const r = SPEAKER_ROLES[roleId];
    const durationSec = Math.max(1, state.speechElapsedSec);
    const { audioBlob, liveTranscript } = await SpeechCaptureEngine.stop();

    const manualText = $('manual-transcript-input').value.trim();
    let finalTranscript = manualText || liveTranscript;
    let deliberatePauses = state.pauseEvents.filter(p => p.type === 'deliberate').length;
    let awkwardPauses = state.pauseEvents.filter(p => p.type === 'awkward').length;
    let longestMidStallSec = state.longestMidStallSec;
    let wc = countWords(finalTranscript);
    let wpm = wc ? Math.round((wc / durationSec) * 60) : 0;
    let fillerInfo = countFillers(finalTranscript);
    let noiseNote = 'Word-gap pause tracker measured gaps strictly between recognized spoken words (ignoring background noise).';
    let geminiVerified = false;

    // Optional Gemini Multimodal Audio Verification (Philippine English + Debate Terms + Pause Check)
    if (GeminiClient.hasKey() && audioBlob && audioBlob.size > 1500) {
      $('audio-processing-banner').classList.remove('hidden');
      $('btn-finish-speech').disabled = true;
      try {
        const b64 = await blobToBase64(audioBlob);
        const res = await GeminiClient.transcribeAndVerifyAudio({
          audioBase64: b64,
          mimeType: state.audioMimeType,
          liveTranscript: finalTranscript,
          clientPauseSummary: { deliberatePauses, awkwardPauses, longestMidStallSec: Number(longestMidStallSec.toFixed(1)), wordGapCount: state.pauseEvents.length },
          durationSec,
          roleName: r.name,
          motion: state.roundMotion
        });
        if (res.transcript && res.transcript.trim().length > 5 && !manualText) {
          finalTranscript = res.transcript.trim();
        }
        if (typeof res.wpm === 'number' && res.wpm > 0) wpm = Math.round(res.wpm);
        if (typeof res.deliberatePauses === 'number') deliberatePauses = res.deliberatePauses;
        if (typeof res.awkwardPauses === 'number') awkwardPauses = res.awkwardPauses;
        if (typeof res.longestMidStallSec === 'number') longestMidStallSec = res.longestMidStallSec;
        if (res.fillerCounts && typeof res.fillerCounts === 'object') {
          fillerInfo = mergeFillerCounts(finalTranscript, res.fillerCounts);
        } else {
          fillerInfo = countFillers(finalTranscript);
        }
        if (res.noiseNote) noiseNote = res.noiseNote;
        geminiVerified = true;
        showToast('Gemini verified transcript & spoken pauses!', 'ok');
      } catch (err) {
        showToast(`Audio verification skipped (${err.message}). Using live captions.`, 'warn', 4500);
      } finally {
        $('audio-processing-banner').classList.add('hidden');
        $('btn-finish-speech').disabled = false;
      }
    }

    const ot = computeOvertimePenalty(durationSec, state.speechTotalSec);
    state.speeches[roleId] = {
      roleId,
      controller: 'human',
      speakerName: getSpeakerDisplayName(roleId),
      transcript: finalTranscript || '(No speech text captured)',
      allottedSec: state.speechTotalSec,
      durationSec,
      overtimeSec: ot.overtimeSec,
      overtimePenalty: ot.penalty,
      overtimeLabel: ot.label,
      wpm,
      deliberatePauses,
      awkwardPauses,
      longestMidStallSec,
      fillerCount: fillerInfo.total,
      fillerBreakdown: fillerInfo.breakdown,
      noiseNote,
      geminiVerified,
      phraseHits: detectUsedPhrases(finalTranscript)
    };

    prepareTurn(state.activeTurnIndex + 1);
  }

  /* ---- AI Turn Handlers ---- */
  function syncAiSubtitleModeUI() {
    const hide = state.hideAiSubs && !state.aiTranscriptRevealed;
    $('ai-subtitles-box').classList.toggle('hidden', hide);
    $('ai-listening-shield').classList.toggle('hidden', !hide);
    $('btn-ai-toggle-subs').textContent = state.hideAiSubs ? 'Show AI Subtitles' : 'Hide AI Subtitles';
    $('ai-subtitle-label').textContent = hide ? 'Real-Round Listening Mode' : 'AI Speech Transcript';
  }

  function renderAiSentences() {
    const box = $('ai-subtitles-box');
    box.innerHTML = state.aiSentences.map((s, i) => {
      const cls = i < state.aiCurrentSentenceIdx ? 'spoken' : (i === state.aiCurrentSentenceIdx ? 'current' : '');
      return `<span class="ai-sent ${cls}">${escapeHtml(s)} </span>`;
    }).join('');
    const cur = box.querySelector('.ai-sent.current');
    if (cur) cur.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  async function startAITurn(roleId) {
    state.aiSpeechText = '';
    state.aiSentences = [];
    state.aiPlannedPois = [];
    state.aiCurrentSentenceIdx = 0;
    state.aiTranscriptRevealed = false;
    state.aiHumanPoisTaken = 0;
    $('btn-ai-play-pause').disabled = true;
    $('btn-ai-play-pause').textContent = 'Play Speech';
    $('btn-ai-raise-poi').disabled = true;
    $('btn-ai-reveal-after').classList.add('hidden');
    $('ai-subtitles-box').innerHTML = '';
    syncAiSubtitleModeUI();

    $('ai-loading-spinner').classList.remove('hidden');

    // Reuse pre-generated opening AI speech ONLY if seat 0 matches motion & difficulty
    let pregenUrls = null;
    const canReuse = state.activeTurnIndex === 0
      && state.pregenAi
      && state.pregenAi.roleId === roleId
      && state.pregenAi.motion === state.roundMotion
      && state.pregenAi.difficulty === state.difficulty;

    let result;
    if (canReuse) {
      $('ai-status-text').textContent = `Using pre-generated ${SPEAKER_ROLES[roleId].name} speech…`;
      result = {
        speechText: state.pregenAi.speechText,
        plannedPois: state.pregenAi.plannedPois
      };
      pregenUrls = state.pregenAi.audioUrls;
    } else {
      $('ai-status-text').textContent = GeminiClient.hasKey()
        ? `Generating ${SPEAKER_ROLES[roleId].name} (${state.difficulty.toUpperCase()}) speech via Gemini...`
        : `Preparing offline structured ${SPEAKER_ROLES[roleId].name} speech...`;

      const priorSpeeches = state.lineup.slice(0, state.activeTurnIndex).map(id => state.speeches[id]).filter(Boolean);
      if (GeminiClient.hasKey()) {
        try {
          result = await GeminiClient.generateAISpeech({
            roleId,
            motion: state.roundMotion,
            difficulty: state.difficulty,
            speakingMinutes: SPEAKER_ROLES[roleId].isReply ? state.replyMinutes : state.speakMinutes,
            priorSpeeches
          });
        } catch (err) {
          showToast(`Gemini speech gen failed (${err.message}). Using offline AI fallback.`, 'warn', 4500);
          result = OfflineEngine.generateAISpeech({ roleId, motion: state.roundMotion, difficulty: state.difficulty });
        }
      } else {
        result = OfflineEngine.generateAISpeech({ roleId, motion: state.roundMotion, difficulty: state.difficulty });
      }
    }

    $('ai-loading-spinner').classList.add('hidden');
    state.aiSpeechText = sanitizeSpokenSpeech(result.speechText || '');
    state.aiPlannedPois = Array.isArray(result.plannedPois) ? result.plannedPois : [];
    state.aiSentences = splitSentences(state.aiSpeechText);
    renderAiSentences();

    $('btn-ai-play-pause').disabled = false;
    $('btn-ai-play-pause').textContent = 'Pause AI';
    const voiceLabel = state.ttsEngine === 'kokoro' && !KokoroEngine.failed
      ? (KOKORO_VOICE_LABELS[state.kokoroVoice] || 'Adam')
      : 'Browser';
    $('ai-status-text').textContent = `AI ${SPEAKER_ROLES[roleId].shortName} (${voiceLabel}) is speaking...`;

    const isLastSpeaker = state.activeTurnIndex >= state.lineup.length - 1;
    $('btn-ai-next-speaker').textContent = isLastSpeaker ? 'Finish Debate →' : 'Next Speaker →';

    startSpeechClock();
    VoiceEngine.playSentences(state.aiSentences, 0, {
      pregenUrls,
      onSentence: () => {
        renderAiSentences();
        updateSpeechTimerUI();
      },
      onComplete: () => handleAiSpeechFinished()
    });
  }

  function saveCurrentAiSpeechRecord() {
    const roleId = state.lineup[state.activeTurnIndex];
    if (!roleId) return;
    const wc = countWords(state.aiSpeechText);
    const dur = Math.max(1, state.speechElapsedSec || Math.round((wc / 135) * 60));
    const ot = computeOvertimePenalty(dur, state.speechTotalSec);
    const fillerInfo = countFillers(state.aiSpeechText);
    state.speeches[roleId] = {
      roleId,
      controller: 'ai',
      speakerName: getSpeakerDisplayName(roleId),
      transcript: state.aiSpeechText,
      plannedPois: state.aiPlannedPois,
      allottedSec: state.speechTotalSec,
      durationSec: dur,
      overtimeSec: ot.overtimeSec,
      overtimePenalty: ot.penalty,
      overtimeLabel: ot.label,
      wpm: wc ? Math.round((wc / dur) * 60) : 135,
      deliberatePauses: Math.max(1, Math.floor(state.aiSentences.length / 4)),
      awkwardPauses: 0,
      longestMidStallSec: 0,
      fillerCount: fillerInfo.total,
      fillerBreakdown: fillerInfo.breakdown,
      noiseNote: 'AI synthesized speech delivered via browser SpeechSynthesis.',
      geminiVerified: false,
      phraseHits: detectUsedPhrases(state.aiSpeechText)
    };
  }

  function handleAiSpeechFinished() {
    // Immediately stop timer and POI triggers when AI finishes speaking
    if (state.speechTimerInterval) {
      clearInterval(state.speechTimerInterval);
      state.speechTimerInterval = null;
    }
    state.speechPaused = true;
    $('btn-ai-play-pause').textContent = 'Replay';
    $('btn-ai-raise-poi').disabled = true;
    if (state.hideAiSubs) $('btn-ai-reveal-after').classList.remove('hidden');

    const isLastSpeaker = state.activeTurnIndex >= state.lineup.length - 1;
    if (isLastSpeaker) {
      $('ai-status-text').textContent = 'Final speech complete — timer stopped. Ending debate...';
      saveCurrentAiSpeechRecord();
      if (state.aiFinishAutoTimer) clearTimeout(state.aiFinishAutoTimer);
      state.aiFinishAutoTimer = setTimeout(() => {
        state.aiFinishAutoTimer = null;
        enterDebateEnded();
      }, 900);
    } else {
      $('ai-status-text').textContent = 'AI speech finished — timer stopped. Click "Next Speaker" to proceed.';
    }
  }

  function finishAITurn() {
    cleanupTurnTimers();
    VoiceEngine.stop();
    saveCurrentAiSpeechRecord();
    prepareTurn(state.activeTurnIndex + 1);
  }

  function enterDebateEnded() {
    cleanupTurnTimers();
    stopPrepTimer();
    VoiceEngine.stop();
    $('prep-editor-card')?.classList.remove('board-expanded');
    $('chamber-notes-card')?.classList.remove('board-expanded');

    $('ended-motion-display').textContent = state.roundMotion;
    const completed = state.lineup.filter(id => Boolean(state.speeches[id]?.transcript)).length;
    const totalSec = state.lineup.reduce((acc, id) => acc + (state.speeches[id]?.durationSec || 0), 0);
    const modeLabel = state.mode === 'solo' ? `Solo vs. AI (${state.difficulty})` : '2-Player Pass-and-Play';
    $('ended-round-stats').innerHTML = `
      <span class="chip chip-gov">${completed}/${state.lineup.length} Speeches Completed</span>
      <span class="chip chip-neutral">Total Time: ${fmtTime(totalSec)}</span>
      <span class="chip chip-neutral">${escapeHtml(modeLabel)}</span>
    `;
    switchView('ended');
  }

  /* ==========================================================================
     12. INTERACTIVE 15-SECOND POI CONTROLLER
     ========================================================================== */

  function startPoiCountdown(onEnd) {
    if (state.poiTimerInterval) clearInterval(state.poiTimerInterval);
    state.poiRemainingSec = 15;
    $('poi-countdown-label').textContent = '15s';
    $('poi-progress-fill').style.width = '100%';
    state.poiTimerInterval = setInterval(() => {
      state.poiRemainingSec = Math.max(0, state.poiRemainingSec - 0.25);
      $('poi-countdown-label').textContent = `${Math.ceil(state.poiRemainingSec)}s`;
      $('poi-progress-fill').style.width = `${(state.poiRemainingSec / 15) * 100}%`;
      if (state.poiRemainingSec <= 0) {
        clearInterval(state.poiTimerInterval);
        state.poiTimerInterval = null;
        if (onEnd) onEnd();
      }
    }, 250);
  }

  function stopPoiDictation(statusText = '') {
    if (state.poiRecognition) {
      try { state.poiRecognition.onend = null; state.poiRecognition.onerror = null; state.poiRecognition.abort(); } catch {}
      state.poiRecognition = null;
    }
    state.poiDictating = false;
    if ($('btn-poi-mic-toggle')) $('btn-poi-mic-toggle').textContent = 'Dictate POI (Mic)';
    if (statusText && $('poi-mic-status')) $('poi-mic-status').textContent = statusText;
  }

  function closePoiModal() {
    if (state.poiTimerInterval) { clearInterval(state.poiTimerInterval); state.poiTimerInterval = null; }
    stopPoiDictation('');
    state.poiOfferPending = false;
    state.poiActive = false;
    $('poi-modal').classList.add('hidden');
    updatePoiButtonStates();
  }

  function declineIncomingPoi(viaVoice = false) {
    if (!state.poiOfferPending) return;
    closePoiModal();
    startPoiCooldown();
    showToast(
      viaVoice ? 'POI auto-declined ("No thank you" heard).' : 'POI declined.',
      'ok',
      2200
    );
  }

  function openIncomingPoiModal({ fromLabel, poiText, speakIt = false }) {
    if (state.poiActive || state.poiCooldownRemaining > 0) return;
    state.poiActive = true;
    state.poiOfferPending = true;
    state.poiPendingText = poiText;
    // Keep SpeechCaptureEngine running during pending offer so user can say "No thank you" hands-free!
    updatePoiButtonStates();

    $('poi-modal-title').textContent = `${fromLabel} rises for a POI`;
    $('poi-offer-state').classList.remove('hidden');
    $('poi-active-state').classList.add('hidden');
    $('poi-human-ask-state').classList.add('hidden');
    $('poi-countdown-label').textContent = '15s';
    $('poi-progress-fill').style.width = '100%';
    $('poi-modal').classList.remove('hidden');

    $('btn-poi-accept').onclick = async () => {
      state.poiOfferPending = false;
      // Pause human speech capture ONLY once POI is accepted so opponent's POI isn't logged as speaker text
      if (SpeechCaptureEngine.active) SpeechCaptureEngine.pauseRecognition();
      $('poi-offer-state').classList.add('hidden');
      $('poi-active-state').classList.remove('hidden');
      $('poi-speech-text').textContent = speakIt
        ? poiText
        : `${fromLabel} has the floor for 15 seconds to deliver their Point of Information.`;
      startPoiCountdown(() => {
        BellEngine.ring(1);
        resumeAfterPoi();
      });
      if (speakIt) await VoiceEngine.speakOne(poiText, state.aiRate);
    };

    $('btn-poi-decline').onclick = () => declineIncomingPoi(false);

    $('btn-poi-done').onclick = () => {
      VoiceEngine.stop();
      resumeAfterPoi();
    };
  }

  function openHumanAskPoiModal() {
    if (state.poiCooldownRemaining > 0) {
      showToast(`POI on cooldown (${Math.ceil(state.poiCooldownRemaining)}s left).`, 'warn', 1800);
      return;
    }
    if (state.aiHumanPoisTaken >= 4) {
      showToast('AI declines ("No thank you — I have already taken four POIs.").', 'warn', 3000);
      startPoiCooldown();
      return;
    }
    state.aiHumanPoisTaken++;
    state.poiActive = true;
    state.poiOfferPending = false;
    VoiceEngine.stop(); // Stop AI immediately so it focuses on the question
    updatePoiButtonStates();
    const roleId = state.lineup[state.activeTurnIndex];

    $('poi-modal-title').textContent = `AI ${SPEAKER_ROLES[roleId].shortName} Accepted Your POI — Listening`;
    $('ai-status-text').textContent = `AI ${SPEAKER_ROLES[roleId].shortName} paused to answer your POI...`;
    $('poi-offer-state').classList.add('hidden');
    $('poi-active-state').classList.add('hidden');
    $('poi-human-ask-state').classList.remove('hidden');
    $('poi-human-input').value = '';
    $('poi-ai-reply-box').classList.add('hidden');
    $('poi-ai-reply-box').textContent = '';
    $('btn-poi-submit').disabled = false;
    $('poi-mic-status').textContent = '';
    $('poi-modal').classList.remove('hidden');
    $('poi-human-input').focus();

    startPoiCountdown(() => {
      BellEngine.ring(1);
    });

    $('btn-poi-submit').onclick = async () => {
      stopPoiDictation('');
      const poiText = $('poi-human-input').value.trim();
      if (!poiText) {
        showToast('Enter or dictate your POI first.', 'warn');
        return;
      }
      if (state.poiTimerInterval) { clearInterval(state.poiTimerInterval); state.poiTimerInterval = null; }
      $('btn-poi-submit').disabled = true;
      $('poi-ai-reply-box').classList.remove('hidden');
      $('poi-ai-reply-box').textContent = 'AI is focusing on your question...';

      let reply;
      if (GeminiClient.hasKey()) {
        try {
          const excerpt = state.aiSentences.slice(0, state.aiCurrentSentenceIdx + 1).join(' ');
          reply = await GeminiClient.respondToHumanPoi({
            roleId, motion: state.roundMotion, difficulty: state.difficulty,
            humanPoiText: poiText, currentSpeechExcerpt: excerpt
          });
        } catch {
          reply = `Even if that were true, it misses the bigger picture. Our core mechanism still stands stronger on scale and probability. Returning to my case.`;
        }
      } else {
        reply = `Even if that were true, it misses the bigger picture. On paper your critique sounds neat, but in real life our core impact still wins. Returning to my case.`;
      }

      $('poi-ai-reply-box').textContent = `AI Response: ${reply}`;
      await VoiceEngine.speakOne(reply, state.aiRate);
      setTimeout(() => resumeAfterPoi(true), 600);
    };

    $('btn-poi-cancel').onclick = () => resumeAfterPoi(true);
  }

  function resumeAfterPoi(resumeAi = false) {
    closePoiModal();
    startPoiCooldown();
    if (resumeAi) {
      $('ai-status-text').textContent = 'AI resuming speech...';
      VoiceEngine.playSentences(state.aiSentences, Math.min(state.aiCurrentSentenceIdx + 1, state.aiSentences.length), {
        pregenUrls: state.pregenAi?.roleId === state.lineup[state.activeTurnIndex] ? state.pregenAi.audioUrls : null,
        onSentence: () => { renderAiSentences(); updateSpeechTimerUI(); },
        onComplete: () => handleAiSpeechFinished()
      });
    } else if (SpeechCaptureEngine.active && !state.speechPaused) {
      SpeechCaptureEngine.resumeRecognition();
    }
  }

  /* ==========================================================================
     13. ADJUDICATION DASHBOARD & EXPORT (MARKDOWN / PRINTABLE PDF)
     ========================================================================== */

  async function runAdjudication() {
    cleanupTurnTimers();
    VoiceEngine.stop();
    if (SpeechCaptureEngine.active) await SpeechCaptureEngine.stop();

    switchView('adjudication');
    $('adj-loading-state').classList.remove('hidden');
    $('adj-content').classList.add('hidden');

    // Ensure every speaker slot has a record
    state.lineup.forEach(roleId => {
      if (!state.speeches[roleId]) {
        const ot = computeOvertimePenalty(0, 0);
        state.speeches[roleId] = {
          roleId, controller: getSeatController(roleId),
          speakerName: getSpeakerDisplayName(roleId),
          transcript: '(Speech skipped / not delivered)',
          allottedSec: SPEAKER_ROLES[roleId].isReply ? state.replyMinutes * 60 : state.speakMinutes * 60,
          durationSec: 0, overtimeSec: ot.overtimeSec, overtimePenalty: ot.penalty, overtimeLabel: ot.label,
          wpm: 0, deliberatePauses: 0, awkwardPauses: 0,
          longestMidStallSec: 0, fillerCount: 0, fillerBreakdown: {},
          noiseNote: 'Speech ended before completion.', geminiVerified: false, phraseHits: []
        };
      }
    });

    let ballot;
    if (GeminiClient.hasKey()) {
      try {
        ballot = await GeminiClient.adjudicateRound({
          motion: state.roundMotion,
          lineup: state.lineup,
          speeches: state.speeches
        });
        ballot.offline = false;
      } catch (err) {
        showToast(`Gemini adjudication failed (${err.message}). Showing offline heuristic grading.`, 'warn', 5000);
        ballot = OfflineEngine.adjudicateRound({ motion: state.roundMotion, lineup: state.lineup, speeches: state.speeches });
      }
    } else {
      ballot = OfflineEngine.adjudicateRound({ motion: state.roundMotion, lineup: state.lineup, speeches: state.speeches });
    }

    ballot = normalizeBallot(ballot, state.lineup);
    state.adjudication = ballot;
    state.selectedAuditRole = ballot.speakers?.[0]?.roleId || state.lineup[0];
    $('adj-loading-state').classList.add('hidden');
    $('adj-content').classList.remove('hidden');
    renderAdjudication();
  }

  function renderAdjudication() {
    const b = state.adjudication;
    if (!b) return;

    $('adj-offline-notice').classList.toggle('hidden', !b.offline);
    $('adj-mode-badge').textContent = b.offline
      ? 'Offline Heuristic Grading · Matter /40 · Method /40 · Manner /20'
      : `Gemini Adjudication (${GeminiClient.getModel()}) · Matter /40 · Method /40 · Manner /20`;

    const wp = $('adj-winner-pill');
    if (b.winner === 'GOV') { wp.textContent = 'GOVERNMENT WINS'; wp.className = 'winner-pill'; }
    else if (b.winner === 'OPP') { wp.textContent = 'OPPOSITION WINS'; wp.className = 'winner-pill opp'; }
    else { wp.textContent = 'DRAW / TIE'; wp.className = 'winner-pill tie'; }

    $('adj-motion-display').textContent = state.roundMotion;
    $('adj-gov-total').textContent = String(b.govTeamScore ?? 0);
    $('adj-opp-total').textContent = String(b.oppTeamScore ?? 0);
    $('adj-rfd-text').textContent = b.summaryRfd || '';

    $('adj-clashes-box').innerHTML = (b.clashes || []).map(c => `
      <div class="clash-item">
        <strong>${escapeHtml(c.title)} <span class="chip ${c.winner === 'GOV' ? 'chip-gov' : (c.winner === 'OPP' ? 'chip-opp' : 'chip-neutral')}">${escapeHtml(c.winner)}</span></strong>
        <span class="muted">${escapeHtml(c.summary)}</span>
      </div>
    `).join('');

    // Speaker Score Cards
    $('adj-speaker-cards').innerHTML = (b.speakers || []).map(sp => {
      const r = SPEAKER_ROLES[sp.roleId] || { name: sp.roleId, side: 'gov', blueprint: '?' };
      const sData = state.speeches[sp.roleId] || {};
      return `
        <div class="score-card ${r.side}">
          <div class="score-card-head">
            <div>
              <h3>${escapeHtml(r.name)} (${escapeHtml(sp.roleId)})</h3>
              <div class="muted small">${escapeHtml(sData.speakerName || '')} · ${escapeHtml(r.blueprint)}</div>
            </div>
            <div class="score-total-big">${sp.total}<span>/100</span></div>
          </div>
          <div class="score-bar-row">
            <div class="score-bar-labels"><span>Matter</span><strong>${sp.matter}/40</strong></div>
            <div class="score-bar-track"><div class="score-bar-fill matter" style="width:${(sp.matter / 40) * 100}%"></div></div>
          </div>
          <div class="score-bar-row">
            <div class="score-bar-labels"><span>Method</span><strong>${sp.method}/40</strong></div>
            <div class="score-bar-track"><div class="score-bar-fill method" style="width:${(sp.method / 40) * 100}%"></div></div>
          </div>
          <div class="score-bar-row">
            <div class="score-bar-labels"><span>Manner</span><strong>${sp.manner}/20</strong></div>
            <div class="score-bar-track"><div class="score-bar-fill manner" style="width:${(sp.manner / 20) * 100}%"></div></div>
          </div>
        </div>
      `;
    }).join('');

    // Fallacy Radar
    const fBox = $('adj-fallacy-radar');
    if (!b.fallacies || b.fallacies.length === 0) {
      fBox.innerHTML = '<div class="fallacy-none">No major logical fallacies flagged among the 7 tracked fallacies!</div>';
    } else {
      fBox.innerHTML = b.fallacies.map(f => `
        <div class="fallacy-card">
          <div class="fallacy-type">${escapeHtml(f.fallacy)}</div>
          <div class="fallacy-who">Speaker: <strong>${escapeHtml(f.speakerRole)}</strong></div>
          <div class="fallacy-quote">“${escapeHtml(f.quote)}”</div>
          <div class="muted">${escapeHtml(f.explanation)}</div>
        </div>
      `).join('');
    }

    // Speaker Audit Tabs
    $('adj-speaker-tabs').innerHTML = (b.speakers || []).map(sp =>
      `<button type="button" class="audit-tab-btn ${sp.roleId === state.selectedAuditRole ? 'active' : ''}" data-role="${sp.roleId}">${sp.roleId}</button>`
    ).join('');
    $('adj-speaker-tabs').querySelectorAll('.audit-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedAuditRole = btn.dataset.role;
        renderAdjudication();
      });
    });

    const activeSp = (b.speakers || []).find(s => s.roleId === state.selectedAuditRole) || b.speakers?.[0];
    if (activeSp) $('adj-speaker-detail').innerHTML = buildSpeakerAuditHtml(activeSp);

    // Populate print-only all-speaker audit view
    $('adj-print-all-audits').innerHTML = (b.speakers || []).map(sp => `
      <div class="print-speaker-block">
        <h3>${escapeHtml(SPEAKER_ROLES[sp.roleId]?.name || sp.roleId)} (${sp.roleId}) — ${sp.total}/100 (M:${sp.matter} / Me:${sp.method} / Ma:${sp.manner})</h3>
        ${buildSpeakerAuditHtml(sp)}
      </div>
    `).join('');
  }

  function buildSpeakerAuditHtml(sp) {
    const d = state.speeches[sp.roleId] || {};
    const arel = sp.arel || {};
    const loyalty = sp.motionLoyalty || { loyal: true, note: '' };
    const phrases = d.phraseHits || detectUsedPhrases(d.transcript || '');
    const fillers = Object.entries(d.fillerBreakdown || {}).map(([k, v]) => `${k}: ${v}`).join(', ') || 'None';
    const wpmColor = d.wpm >= 120 && d.wpm <= 165 ? '#6ee7b7' : (d.wpm > 0 ? '#fcd34d' : '');

    return `
      <div class="audit-grid">
        <div class="audit-panel">
          <h4>Framework Audit (AREL · T-B-B-T · S-R-P)</h4>
          <div class="arel-grid">
            <div class="arel-pill ${arel.A ? 'hit' : 'miss'}">A ${arel.A ? '✓' : '✕'}</div>
            <div class="arel-pill ${arel.R ? 'hit' : 'miss'}">R ${arel.R ? '✓' : '✕'}</div>
            <div class="arel-pill ${arel.E ? 'hit' : 'miss'}">E ${arel.E ? '✓' : '✕'}</div>
            <div class="arel-pill ${arel.L ? 'hit' : 'miss'}">L ${arel.L ? '✓' : '✕'}</div>
          </div>
          <p class="small muted">${escapeHtml(arel.note || '')}</p>
          <p class="small" style="margin-top:0.45rem;"><strong>T-B-B-T Rebuttals:</strong> ${sp.tbbt?.na ? 'N/A — ' : (sp.tbbt?.executed ? '✓ ' : '⚠ ')}${escapeHtml(sp.tbbt?.note || '')}</p>
          <p class="small" style="margin-top:0.3rem;"><strong>S-R-P Weighing:</strong> ${sp.srp?.executed ? '✓' : '⚠'} ${escapeHtml(sp.srp?.note || '')}</p>
          <p class="small" style="margin-top:0.3rem;"><strong>Role Compliance:</strong> ${escapeHtml(sp.roleCompliance || '')}</p>
          <div class="loyalty-badge ${loyalty.loyal ? 'loyalty-ok' : 'loyalty-warn'}">
            Motion Loyalty: ${loyalty.loyal ? 'Loyal ✓' : 'Softened / Undercut ⚠'}
          </div>
          <p class="small muted" style="margin-top:0.25rem;">${escapeHtml(loyalty.note || '')}</p>
        </div>

        <div class="audit-panel">
          <h4>Delivery &amp; Pause Accuracy Report</h4>
          <div class="delivery-stats-grid">
            <div class="d-stat"><span class="d-stat-label">Speaking Pace</span><span class="d-stat-val" style="color:${wpmColor}">${d.wpm || 0} WPM</span></div>
            <div class="d-stat"><span class="d-stat-label">Time / Overtime</span><span class="d-stat-val" style="font-size:0.9rem;">${fmtTime(d.durationSec || 0)} · ${escapeHtml(d.overtimeLabel || computeOvertimePenalty(d.durationSec || 0, d.allottedSec || 0).label)}</span></div>
            <div class="d-stat"><span class="d-stat-label">Deliberate (1.0–2.5s)</span><span class="d-stat-val" style="color:#6ee7b7">${d.deliberatePauses || 0}</span></div>
            <div class="d-stat"><span class="d-stat-label">Awkward Blanks (&gt;3s)</span><span class="d-stat-val" style="color:#fca5a5">${d.awkwardPauses || 0}</span></div>
            <div class="d-stat"><span class="d-stat-label">Longest Mid-Stall</span><span class="d-stat-val">${(d.longestMidStallSec || 0).toFixed(1)}s</span></div>
            <div class="d-stat"><span class="d-stat-label">Fillers</span><span class="d-stat-val">${d.fillerCount || 0}</span></div>
          </div>
          <p class="small"><strong>Filler Breakdown:</strong> ${escapeHtml(fillers)}</p>
          <p class="small muted" style="margin-top:0.25rem;">${d.geminiVerified ? '✓ Gemini audio-verified transcript & pauses.' : ''} ${escapeHtml(d.noiseNote || '')}</p>
        </div>
      </div>

      <div class="audit-grid">
        <div class="audit-panel">
          <h4>Phrase Bank Tracker (${phrases.length}/32 Used)</h4>
          ${phrases.length
            ? `<div class="phrase-hit-list">${phrases.map(p => `<div class="phrase-hit"><strong>[${escapeHtml(p.id)} · ${escapeHtml(p.category)}]</strong> ${escapeHtml(p.phrase)}<div class="small muted">Matched: “${escapeHtml(p.snippet)}”</div></div>`).join('')}</div>`
            : '<p class="small muted">No exact Strong Phrases Guide lines matched. Load your Starter 3 in Prep next round!</p>'}
        </div>

        <div class="audit-panel">
          <h4>3 Concrete Tips for Next Round</h4>
          <ol class="tips-list">
            ${(sp.tips || []).map(t => `<li>${escapeHtml(t)}</li>`).join('')}
          </ol>
        </div>
      </div>

      <div class="audit-panel">
        <h4>Transcript (${escapeHtml(d.speakerName || sp.roleId)})</h4>
        <div class="transcript-box">${escapeHtml(d.transcript || '')}</div>
      </div>
    `;
  }

  function exportDebateRundown() {
    const lines = [
      `# ASPAR Debate Rundown`,
      ``,
      `- **Motion:** ${state.roundMotion}`,
      `- **Date:** ${new Date().toISOString().slice(0, 10)}`,
      `- **Mode:** ${state.mode === 'solo' ? `Solo vs. AI (${state.difficulty})` : '2-Player Pass-and-Play'}`,
      `- **Lineup:** ${state.lineup.join(' → ')}`,
      ``
    ];
    if (state.adjudication) {
      lines.push(
        `## Verdict`,
        `- **Winner:** ${state.adjudication.winner} (Gov ${state.adjudication.govTeamScore} vs. Opp ${state.adjudication.oppTeamScore})`,
        `- **RFD:** ${state.adjudication.summaryRfd}`,
        ``
      );
    }
    lines.push(`## Speeches & Transcripts`);
    state.lineup.forEach((roleId, i) => {
      const r = SPEAKER_ROLES[roleId];
      const d = state.speeches[roleId] || {};
      const ot = computeOvertimePenalty(d.durationSec || 0, d.allottedSec || 0);
      lines.push(
        `### ${i + 1}. ${r.name} (${roleId}) — ${d.speakerName || roleId}`,
        `- **Time:** ${fmtTime(d.durationSec || 0)} (${ot.label}) | **WPM:** ${d.wpm || 0} | **Deliberate Pauses:** ${d.deliberatePauses || 0} | **Awkward Blanks (>3s):** ${d.awkwardPauses || 0} | **Fillers:** ${d.fillerCount || 0}`,
        `- **Phrase Hits:** ${(d.phraseHits || []).map(p => p.id).join(', ') || 'None'}`,
        ``,
        `> ${(d.transcript || '(No transcript recorded)').replace(/\n+/g, ' ')}`,
        ``
      );
    });
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aspar-debate-rundown-${new Date().toISOString().slice(0, 10)}.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Debate rundown saved!', 'ok');
  }

  function exportMarkdownReport() {
    const b = state.adjudication;
    if (!b) return;
    const lines = [
      `# ASPAR Debate Round Report`,
      ``,
      `- **Motion:** ${state.roundMotion}`,
      `- **Date:** ${new Date().toISOString().slice(0, 10)}`,
      `- **Mode:** ${state.mode === 'solo' ? `Solo vs. AI (${state.difficulty})` : '2-Player Pass-and-Play'}`,
      `- **Adjudication:** ${b.offline ? 'Offline Heuristic Grading' : `Gemini (${GeminiClient.getModel()})`}`,
      `- **Winner:** ${b.winner} (Gov ${b.govTeamScore} vs. Opp ${b.oppTeamScore})`,
      ``,
      `## Reason for Decision (RFD)`,
      b.summaryRfd,
      ``
    ];

    if (b.fallacies?.length) {
      lines.push(`## Fallacy Radar`);
      b.fallacies.forEach(f => lines.push(`- **${f.fallacy}** (${f.speakerRole}): "${f.quote}" — ${f.explanation}`));
      lines.push('');
    }

    lines.push(`## Speaker Breakdown`);
    (b.speakers || []).forEach(sp => {
      const d = state.speeches[sp.roleId] || {};
      const phrases = (d.phraseHits || []).map(p => `${p.id} (${p.phrase})`).join('; ') || 'None';
      lines.push(
        `### ${SPEAKER_ROLES[sp.roleId]?.name || sp.roleId} (${sp.roleId}) — ${sp.total}/100`,
        `- **Scores:** Matter ${sp.matter}/40 | Method ${sp.method}/40 | Manner ${sp.manner}/20`,
        `- **AREL:** A:${sp.arel?.A ? 'Y' : 'N'} R:${sp.arel?.R ? 'Y' : 'N'} E:${sp.arel?.E ? 'Y' : 'N'} L:${sp.arel?.L ? 'Y' : 'N'} — ${sp.arel?.note || ''}`,
        `- **T-B-B-T:** ${sp.tbbt?.note || ''} | **S-R-P:** ${sp.srp?.note || ''}`,
        `- **Motion Loyalty:** ${sp.motionLoyalty?.loyal ? 'Loyal' : 'WARNING — Softened/Undercut'} (${sp.motionLoyalty?.note || ''})`,
        `- **Delivery:** ${d.wpm || 0} WPM | Deliberate pauses: ${d.deliberatePauses || 0} | Awkward blanks (>3s): ${d.awkwardPauses || 0} | Longest stall: ${(d.longestMidStallSec || 0).toFixed(1)}s | Fillers: ${d.fillerCount || 0}`,
        `- **Phrase Bank Hits:** ${phrases}`,
        `- **Tips:** ${(sp.tips || []).map((t, i) => `${i + 1}) ${t}`).join(' ')}`,
        ``,
        `> **Transcript:** ${(d.transcript || '').replace(/\n+/g, ' ')}`,
        ``
      );
    });

    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aspar-round-report-${new Date().toISOString().slice(0, 10)}.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Markdown round report downloaded!', 'ok');
  }

  /* ==========================================================================
     14. PLAYBOOK CHEAT SHEET & CHAMBER SLIDE-OVER DRAWER
     ========================================================================== */

  function renderPlaybookModal() {
    const fwRows = Object.values(CORE_FRAMEWORKS).map(f => `
      <tr>
        <td><strong>${escapeHtml(f.name)}</strong></td>
        <td>${escapeHtml(f.purpose)}</td>
        <td>${f.steps.map(s => `<strong>${s.k}</strong> (${escapeHtml(s.label)})`).join(' → ')}</td>
      </tr>
    `).join('');

    const roleRows = CANONICAL_ORDER.filter(id => id !== 'OR' && id !== 'GR').map(id => {
      const r = SPEAKER_ROLES[id];
      return `<tr><td><strong>${escapeHtml(r.name)} (${id})</strong></td><td><span class="bp-code">${escapeHtml(r.blueprint)}</span></td><td>${escapeHtml(r.summary)}</td><td>${escapeHtml(r.goldenRule)}</td></tr>`;
    }).join('');

    $('playbook-modal-content').innerHTML = `
      <div class="pb-section">
        <h4>A. The 3 Core Building Blocks</h4>
        <table class="pb-table">
          <thead><tr><th>Acronym</th><th>Used For</th><th>Steps to Remember</th></tr></thead>
          <tbody>${fwRows}</tbody>
        </table>
      </div>
      <div class="pb-section">
        <h4>B. All 6 Speakers + Reply at a Glance</h4>
        <table class="pb-table">
          <thead><tr><th>Speaker Role</th><th>Blueprint</th><th>Inside Your Speech</th><th>Golden Rule</th></tr></thead>
          <tbody>
            ${roleRows}
            <tr><td><strong>Reply (OR / GR)</strong></td><td><span class="bp-code">W-W</span></td><td>Why you won top 2 clashes → Weighing (S-R-P)</td><td>Calm judge tone; NO new arguments; NO POIs.</td></tr>
          </tbody>
        </table>
      </div>
      <div class="pb-tip"><strong>Quick Prep Tip:</strong> Write your role's blueprint (like <code>C-M-A</code> or <code>R-R-A</code>) across the top of your pad, plus your Top 3 Phrases in the corner so you never blank mid-speech.</div>
    `;
  }

  function openChamberDrawer(tab = 'notes') {
    const safeTab = (!state.allowPhraseBank && tab === 'phrases') ? 'notes' : tab;
    $('chamber-drawer-backdrop').classList.remove('hidden');
    $('chamber-drawer').classList.remove('hidden');
    switchDrawerTab(safeTab);

    // Populate note role dropdown
    const sel = $('drawer-note-role');
    sel.innerHTML = state.lineup.map(id => `<option value="${id}">${SPEAKER_ROLES[id].name} (${id})</option>`).join('');
    const curRole = state.lineup[state.activeTurnIndex] || state.lineup[0];
    sel.value = curRole;
    renderDrawerNotes(curRole);
  }

  function closeChamberDrawer() {
    $('chamber-drawer-backdrop').classList.add('hidden');
    $('chamber-drawer').classList.add('hidden');
  }

  function switchDrawerTab(tab) {
    const safeTab = (!state.allowPhraseBank && tab === 'phrases') ? 'notes' : tab;
    $('tab-drawer-notes').classList.toggle('active', safeTab === 'notes');
    $('tab-drawer-phrases').classList.toggle('active', safeTab === 'phrases');
    $('drawer-notes-pane').classList.toggle('hidden', safeTab !== 'notes');
    $('drawer-phrases-pane').classList.toggle('hidden', safeTab !== 'phrases');
  }

  function renderDrawerNotes(roleId) {
    const r = SPEAKER_ROLES[roleId];
    const notes = state.prepNotes[roleId] || { top3: ['', '', ''], html: '', fontSize: '15px' };
    state.prepNotes[roleId] = notes;
    const top3Html = (state.allowPhraseBank && notes.top3.filter(Boolean).length)
      ? `<div class="top3-box"><div class="small"><strong>Top 3 Corner Phrases</strong></div><ol class="tips-list">${notes.top3.filter(Boolean).map(t => `<li>${escapeHtml(t)}</li>`).join('')}</ol></div>`
      : '';
    const html = `
      ${top3Html}
      <div class="private-note-hint">Private notes — not graded (only your spoken speech is judged).</div>
      <div id="drawer-prep-board" class="rich-note-board chamber-note-board" contenteditable="true" role="textbox" aria-multiline="true" data-placeholder="Edit your ${escapeHtml(r.shortName)} notes freely (optional)..."></div>
    `;
    $('drawer-notes-content').innerHTML = html;
    const board = $('drawer-prep-board');
    if (board) {
      board.innerHTML = notes.html || '';
      board.style.fontSize = notes.fontSize || '15px';
      board.oninput = () => {
        notes.html = board.innerHTML === '<br>' ? '' : board.innerHTML;
        if (state.activeChamberPrepRole === roleId) syncChamberPrepBoard();
      };
    }
  }

  /* ==========================================================================
     15. EVENT WIRING & INITIALIZATION
     ========================================================================== */

  function wireEvents() {
    // Topbar
    const syncCustomModelField = () => {
      const isCustom = $('api-model-select').value === 'custom';
      $('api-custom-model-wrap').classList.toggle('hidden', !isCustom);
      return isCustom;
    };
    const getModalSelectedModel = () => {
      const sel = $('api-model-select').value;
      if (sel === 'custom') {
        return normalizeModelName($('api-custom-model-input').value);
      }
      return normalizeModelName(sel);
    };

    $('api-model-select').addEventListener('change', () => {
      if (syncCustomModelField()) $('api-custom-model-input').focus();
    });

    $('btn-open-api-modal').addEventListener('click', () => {
      $('api-key-input').value = GeminiClient.getApiKey();
      const curModel = GeminiClient.getModel();
      if (PRESET_MODELS.includes(curModel)) {
        $('api-model-select').value = curModel;
        $('api-custom-model-input').value = '';
      } else {
        $('api-model-select').value = 'custom';
        $('api-custom-model-input').value = curModel;
      }
      syncCustomModelField();
      $('api-test-result').classList.add('hidden');
      $('api-modal').classList.remove('hidden');
    });
    $('btn-close-api-modal').addEventListener('click', () => $('api-modal').classList.add('hidden'));
    $('btn-toggle-key-vis').addEventListener('click', () => {
      const inp = $('api-key-input');
      const show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      $('btn-toggle-key-vis').textContent = show ? 'Hide' : 'Show';
    });
    $('btn-api-save').addEventListener('click', () => {
      const isCustom = $('api-model-select').value === 'custom';
      const customRaw = $('api-custom-model-input').value.trim();
      if (isCustom && !customRaw) {
        showToast(`No custom model entered — falling back to ${DEFAULT_MODEL}.`, 'warn');
      }
      GeminiClient.saveSettings($('api-key-input').value.trim(), getModalSelectedModel());
      updateApiStatusUI();
      $('api-modal').classList.add('hidden');
      showToast(GeminiClient.hasKey() ? `Gemini API settings saved (${GeminiClient.getModel()})!` : 'API key cleared — offline fallback active.', 'ok');
    });
    $('btn-api-clear').addEventListener('click', () => {
      $('api-key-input').value = '';
      GeminiClient.saveSettings('', getModalSelectedModel());
      updateApiStatusUI();
      $('api-test-result').classList.add('hidden');
      showToast('API key removed from localStorage.', 'ok');
    });
    $('btn-api-test').addEventListener('click', async () => {
      const key = $('api-key-input').value.trim();
      const model = getModalSelectedModel();
      const box = $('api-test-result');
      box.classList.remove('hidden', 'ok', 'err');
      if (!key) {
        box.classList.add('err');
        box.textContent = 'Paste your Google AI Studio API key first.';
        return;
      }
      if ($('api-model-select').value === 'custom' && !$('api-custom-model-input').value.trim()) {
        showToast(`No custom model entered — testing ${DEFAULT_MODEL}.`, 'warn');
      }
      const prevKey = GeminiClient.getApiKey();
      const prevModel = GeminiClient.getModel();
      GeminiClient.saveSettings(key, model);
      box.textContent = `Testing ${model}...`;
      try {
        const res = await GeminiClient.testConnection();
        box.classList.add('ok');
        box.textContent = `Connected to ${res.model} in ${res.latencyMs}ms! Reply: "${res.reply}"`;
        updateApiStatusUI();
      } catch (err) {
        GeminiClient.saveSettings(prevKey, prevModel);
        updateApiStatusUI();
        box.classList.add('err');
        box.textContent = `Connection failed: ${err.message}`;
      }
    });

    $('btn-open-playbook-modal').addEventListener('click', () => {
      renderPlaybookModal();
      $('playbook-modal').classList.remove('hidden');
    });
    $('btn-close-playbook-modal').addEventListener('click', () => $('playbook-modal').classList.add('hidden'));

    $('btn-reset-round').addEventListener('click', async () => {
      if (state.view !== 'setup' && !confirm('Return to Setup and end the current session?')) return;
      stopPrepTimer();
      cleanupTurnTimers();
      VoiceEngine.stop();
      if (state.pregenAi?.audioUrls) KokoroEngine.revokeUrlMap(state.pregenAi.audioUrls);
      state.pregenAi = null;
      if (SpeechCaptureEngine.active) await SpeechCaptureEngine.stop();
      switchView('setup');
    });

    // Mode cards
    document.querySelectorAll('.mode-card').forEach(card => {
      card.addEventListener('click', () => {
        document.querySelectorAll('.mode-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        state.mode = card.dataset.mode;
        renderLineupUI();
      });
    });

    // Presets
    $('btn-preset-1v1').addEventListener('click', () => {
      state.selectedSeats = { PM: true, DPM: false, GW: false, LO: true, DLO: false, OW: false, REPLY: false };
      renderLineupUI();
    });
    $('btn-preset-2v2').addEventListener('click', () => {
      state.selectedSeats = { PM: true, DPM: true, GW: false, LO: true, DLO: true, OW: false, REPLY: false };
      renderLineupUI();
    });
    $('btn-preset-3v3').addEventListener('click', () => {
      state.selectedSeats = { PM: true, DPM: true, GW: true, LO: true, DLO: true, OW: true, REPLY: true };
      renderLineupUI();
    });

    // Seat checkboxes
    ['PM', 'DPM', 'GW', 'LO', 'DLO', 'OW'].forEach(roleId => {
      $(`seat-${roleId}`).addEventListener('change', (e) => {
        state.selectedSeats[roleId] = e.target.checked;
        renderLineupUI();
      });
    });
    $('seat-REPLY').addEventListener('change', (e) => {
      state.selectedSeats.REPLY = e.target.checked;
      renderLineupUI();
    });

    // Human/AI toggles
    document.querySelectorAll('.ctrl-toggle').forEach(btn => {
      btn.addEventListener('click', () => {
        const r = btn.dataset.role;
        state.seatControl[r] = state.seatControl[r] === 'ai' ? 'human' : 'ai';
        renderLineupUI();
      });
    });
    $('btn-swap-sides').addEventListener('click', () => {
      Object.keys(state.seatControl).forEach(k => {
        state.seatControl[k] = state.seatControl[k] === 'ai' ? 'human' : 'ai';
      });
      renderLineupUI();
    });

    // Difficulty cards
    document.querySelectorAll('.diff-card').forEach(card => {
      card.addEventListener('click', () => {
        document.querySelectorAll('.diff-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        state.difficulty = card.dataset.diff;
        updateArenaSummary();
      });
    });

    // Voice Engine, Kokoro Neural Voice, Rate, Subtitles, Phrase Bank & PvP Names
    const syncVoiceEngineFields = () => {
      const isKokoro = ($('ai-tts-engine')?.value || 'kokoro') === 'kokoro';
      $('kokoro-voice-wrap')?.classList.toggle('hidden', !isKokoro);
      $('browser-voice-wrap')?.classList.toggle('hidden', isKokoro);
    };
    $('ai-tts-engine')?.addEventListener('change', (e) => {
      state.ttsEngine = e.target.value;
      syncVoiceEngineFields();
      updateArenaSummary();
    });
    $('kokoro-voice-select')?.addEventListener('change', (e) => {
      state.kokoroVoice = e.target.value;
      updateArenaSummary();
    });
    $('btn-preview-voice')?.addEventListener('click', async () => {
      const btn = $('btn-preview-voice');
      const sample = "The real question in this round isn't what sounds good on paper; it's what actually works in real life.";
      btn.disabled = true;
      btn.textContent = 'Loading…';
      try {
        if (state.ttsEngine === 'kokoro' && !KokoroEngine.failed) {
          await KokoroEngine.ensureLoaded();
          if (KokoroEngine.tts) {
            btn.textContent = 'Playing…';
            await KokoroEngine.speakOne(sample, state.aiRate);
          } else {
            await SpeechSynthEngine.speakOne(sample, state.aiRate);
          }
        } else {
          btn.textContent = 'Playing…';
          await SpeechSynthEngine.speakOne(sample, state.aiRate);
        }
      } finally {
        btn.disabled = false;
        btn.textContent = '▶ Test';
      }
    });
    syncVoiceEngineFields();
    $('ai-voice-select').addEventListener('change', (e) => { state.aiVoiceUri = e.target.value; });
    $('ai-rate-slider').addEventListener('input', (e) => {
      state.aiRate = Number(e.target.value);
      $('ai-rate-value').textContent = `${state.aiRate.toFixed(2)}×`;
      VoiceEngine.setRate(state.aiRate);
    });
    $('toggle-hide-ai-subs').addEventListener('change', (e) => {
      state.hideAiSubs = e.target.checked;
      updateArenaSummary();
    });
    $('toggle-allow-phrases').addEventListener('change', (e) => {
      state.allowPhraseBank = e.target.checked;
      updateArenaSummary();
    });
    ['input-pvp-gov', 'input-pvp-opp'].forEach(id => {
      $(id).addEventListener('input', updateArenaSummary);
    });

    // Advanced Settings & Motion Popups
    const openAdvanced = () => $('advanced-modal').classList.remove('hidden');
    const closeAdvanced = () => { $('advanced-modal').classList.add('hidden'); updateArenaSummary(); };
    $('btn-open-advanced-modal').addEventListener('click', openAdvanced);
    $('btn-close-advanced-modal').addEventListener('click', closeAdvanced);
    $('btn-done-advanced-modal').addEventListener('click', closeAdvanced);
    document.querySelectorAll('[data-open-advanced="true"]').forEach(el => {
      el.addEventListener('click', openAdvanced);
    });

    const openMotionModal = () => $('motion-modal').classList.remove('hidden');
    const closeMotionModal = () => { $('motion-modal').classList.add('hidden'); updateMotionPreview(); };
    $('btn-open-motion-modal').addEventListener('click', openMotionModal);
    $('btn-close-motion-modal').addEventListener('click', closeMotionModal);
    $('btn-done-motion-modal').addEventListener('click', closeMotionModal);

    // Motions
    document.querySelectorAll('.cat-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('.cat-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        state.motionCategory = chip.dataset.cat;
        renderMotionsDropdown();
      });
    });
    $('motion-select').addEventListener('change', (e) => {
      state.selectedMotion = e.target.value;
      $('custom-motion-input').value = '';
      updateMotionPreview();
    });
    $('custom-motion-input').addEventListener('input', updateMotionPreview);
    $('btn-random-motion').addEventListener('click', () => {
      const cat = state.motionCategory;
      const pool = cat === 'All' ? MOTIONS_BANK : MOTIONS_BANK.filter(m => m.cat === cat);
      const pick = pool[Math.floor(Math.random() * pool.length)];
      state.selectedMotion = pick.text;
      $('motion-select').value = pick.text;
      $('custom-motion-input').value = '';
      updateMotionPreview();
    });
    $('btn-ai-motion').addEventListener('click', async () => {
      const btn = $('btn-ai-motion');
      btn.disabled = true;
      btn.textContent = 'Generating...';
      try {
        if (GeminiClient.hasKey()) {
          const m = await GeminiClient.generateMotion(state.motionCategory);
          $('custom-motion-input').value = m.text;
          updateMotionPreview();
          showToast('Generated new ASPAR motion via Gemini!', 'ok');
        } else {
          const pick = MOTIONS_BANK[Math.floor(Math.random() * MOTIONS_BANK.length)];
          $('custom-motion-input').value = pick.text;
          updateMotionPreview();
          showToast('Offline mode: picked a curated motion. Add API key for fresh AI motions.', 'warn');
        }
      } catch (err) {
        showToast(`Motion generation failed: ${err.message}`, 'err');
      } finally {
        btn.disabled = false;
        btn.textContent = 'AI Generate Motion';
      }
    });

    // Timers quick chips
    document.querySelectorAll('.quick-chips').forEach(group => {
      const targetId = group.dataset.target;
      group.querySelectorAll('button').forEach(b => {
        b.addEventListener('click', () => {
          $(targetId).value = b.dataset.val;
          group.querySelectorAll('button').forEach(x => x.classList.remove('active'));
          b.classList.add('active');
          updatePoiRulePreview();
        });
      });
    });
    ['input-prep-mins', 'input-speak-mins', 'input-reply-mins', 'input-poi-cooldown'].forEach(id => {
      $(id)?.addEventListener('input', () => {
        if (id === 'input-poi-cooldown') {
          state.poiCooldownSec = Math.max(0, Number($('input-poi-cooldown').value) || 0);
        }
        updatePoiRulePreview();
      });
    });

    // Launch buttons
    $('btn-start-prep').addEventListener('click', () => startRound({ skipPrep: false }));
    $('btn-start-direct').addEventListener('click', () => startRound({ skipPrep: true }));

    // Prep room controls
    $('btn-prep-toggle').addEventListener('click', () => {
      state.prepRunning = !state.prepRunning;
      $('btn-prep-toggle').textContent = state.prepRunning ? 'Pause' : 'Resume';
    });
    $('btn-prep-plus1').addEventListener('click', () => {
      state.prepRemainingSec += 60;
      updatePrepClockDisplay();
    });
    $('btn-prep-phrases').addEventListener('click', () => {
      $('prep-phrase-drawer').classList.toggle('hidden');
      $('prep-layout').classList.toggle('drawer-collapsed', $('prep-phrase-drawer').classList.contains('hidden'));
    });
    $('btn-close-prep-phrases').addEventListener('click', () => {
      $('prep-phrase-drawer').classList.add('hidden');
      $('prep-layout').classList.add('drawer-collapsed');
    });
    $('btn-prep-fill-starter').addEventListener('click', () => {
      const notes = state.prepNotes[state.activePrepRole];
      if (!notes) return;
      notes.top3 = [
        "The real question in this round isn't [X]; it's [Y].",
        'On paper, that sounds great. In real life, it falls apart.',
        "And here's why that actually matters."
      ];
      renderPrepRolePad(state.activePrepRole);
    });
    $('prep-phrase-search').addEventListener('input', refreshPrepPhrases);
    $('btn-prep-to-chamber').addEventListener('click', enterChamber);

    // Rich-text formatting toolbars (Prep & Chamber) — prevent blur so mobile/desktop keep selection
    const bindToolbar = (toolbarId, getTargetFn) => {
      const tb = $(toolbarId);
      if (!tb) return;
      tb.querySelectorAll('.toolbar-btn[data-cmd]').forEach(btn => {
        btn.addEventListener('mousedown', (e) => e.preventDefault());
        btn.addEventListener('click', () => {
          const target = getTargetFn();
          if (!target || target.contentEditable === 'false') return;
          target.focus();
          try { document.execCommand(btn.dataset.cmd, false, null); } catch {}
          target.dispatchEvent(new Event('input', { bubbles: true }));
        });
      });
    };
    bindToolbar('prep-editor-toolbar', () => $('prep-note-board'));
    bindToolbar('chamber-editor-toolbar', () => getActiveChamberBoard());

    $('prep-font-size')?.addEventListener('change', (e) => {
      const size = e.target.value;
      const board = $('prep-note-board');
      if (board) board.style.fontSize = size;
      if (state.prepNotes[state.activePrepRole]) state.prepNotes[state.activePrepRole].fontSize = size;
    });
    $('chamber-note-font-size')?.addEventListener('change', (e) => {
      const size = e.target.value;
      const board = getActiveChamberBoard();
      if (board) board.style.fontSize = size;
      if (state.activeChamberNoteTab === 'prep' && state.prepNotes[state.activeChamberPrepRole]) {
        state.prepNotes[state.activeChamberPrepRole].fontSize = size;
      }
    });

    $('btn-prep-insert-bp')?.addEventListener('click', () => {
      if (state.prepLocked) return;
      const r = SPEAKER_ROLES[state.activePrepRole];
      const board = $('prep-note-board');
      if (!r || !board) return;
      const template = r.noteSections.map(s => `<div><strong>${escapeHtml(s.label)}</strong></div><ul><li></li></ul>`).join('');
      board.innerHTML += (board.innerHTML ? '<br/>' : '') + template;
      board.dispatchEvent(new Event('input', { bubbles: true }));
      board.focus();
    });

    $('btn-prep-expand-board')?.addEventListener('click', () => {
      const card = $('prep-editor-card');
      const expanded = card.classList.toggle('board-expanded');
      $('btn-prep-expand-board').textContent = expanded ? '✕ Collapse' : '⤢ Expand';
    });

    $('btn-chamber-expand-board')?.addEventListener('click', () => {
      const card = $('chamber-notes-card');
      const expanded = card.classList.toggle('board-expanded');
      $('btn-chamber-expand-board').textContent = expanded ? '✕ Collapse' : '⤢ Expand';
    });

    // Chamber editable prep & live flow tabs + 2-way sync
    $('tab-chamber-prep')?.addEventListener('click', () => switchChamberNoteTab('prep'));
    $('tab-chamber-flow')?.addEventListener('click', () => switchChamberNoteTab('flow'));
    $('chamber-prep-role-select')?.addEventListener('change', (e) => {
      state.activeChamberPrepRole = e.target.value;
      syncChamberPrepBoard();
    });
    $('chamber-prep-board')?.addEventListener('input', (e) => {
      const roleId = state.activeChamberPrepRole;
      if (!roleId) return;
      if (!state.prepNotes[roleId]) state.prepNotes[roleId] = { top3: ['', '', ''], html: '', fontSize: '15px' };
      state.prepNotes[roleId].html = e.target.innerHTML === '<br>' ? '' : e.target.innerHTML;
    });
    $('chamber-flow-board')?.addEventListener('input', (e) => {
      state.liveFlowNotesHtml = e.target.innerHTML === '<br>' ? '' : e.target.innerHTML;
    });

    // Debate Ended screen buttons
    $('btn-ended-check-results')?.addEventListener('click', runAdjudication);
    $('btn-ended-save-rundown')?.addEventListener('click', exportDebateRundown);
    $('btn-ended-new-round')?.addEventListener('click', () => switchView('setup'));

    // Chamber controls
    $('btn-turn-ready').addEventListener('click', beginActiveTurn);
    $('btn-chamber-notes').addEventListener('click', () => openChamberDrawer('notes'));
    $('btn-chamber-phrases').addEventListener('click', () => openChamberDrawer('phrases'));
    $('btn-close-chamber-drawer').addEventListener('click', closeChamberDrawer);
    $('chamber-drawer-backdrop').addEventListener('click', closeChamberDrawer);
    $('tab-drawer-notes').addEventListener('click', () => switchDrawerTab('notes'));
    $('tab-drawer-phrases').addEventListener('click', () => switchDrawerTab('phrases'));
    $('drawer-note-role').addEventListener('change', (e) => renderDrawerNotes(e.target.value));
    $('chamber-phrase-search').addEventListener('input', refreshChamberPhrases);

    $('btn-bell-mute').addEventListener('click', () => {
      state.bellMuted = !state.bellMuted;
      $('btn-bell-mute').textContent = state.bellMuted ? 'Bell: Off' : 'Bell: On';
    });
    $('btn-manual-bell').addEventListener('click', () => BellEngine.ring(1));
    $('btn-end-round-early').addEventListener('click', () => {
      if (confirm('End the round now and proceed to Adjudication?')) runAdjudication();
    });

    // Human speech controls
    $('btn-mic-start').addEventListener('click', startHumanSpeech);
    $('btn-human-pause').addEventListener('click', toggleHumanPause);
    $('btn-finish-speech').addEventListener('click', finishHumanSpeech);
    $('btn-pvp-poi').addEventListener('click', () => {
      if (state.poiCooldownRemaining > 0) {
        showToast(`POI on cooldown (${Math.ceil(state.poiCooldownRemaining)}s left).`, 'warn', 1800);
        return;
      }
      const roleId = state.lineup[state.activeTurnIndex];
      if (state.mode === 'pvp') {
        const oppLabel = SPEAKER_ROLES[roleId].side === 'gov' ? state.pvpNames.opp : state.pvpNames.gov;
        openIncomingPoiModal({ fromLabel: oppLabel, poiText: '', speakIt: false });
      } else {
        const prevAi = Object.values(state.speeches).reverse().find(s => s.controller === 'ai' && s.plannedPois?.length);
        const defaultPois = [
          `Excuse me, ${SPEAKER_ROLES[roleId].shortName}: how does your case account for real-world enforcement costs in underfunded schools or LGUs?`,
          `Point of Information: even if we accept your best-case scenario, why wouldn't a smaller, targeted policy avoid your downsides?`
        ];
        const pool = prevAi ? prevAi.plannedPois : defaultPois;
        const poiText = pool[Math.floor(Math.random() * pool.length)] || defaultPois[0];
        openIncomingPoiModal({ fromLabel: `AI ${SPEAKER_ROLES[roleId].side === 'gov' ? 'Opposition' : 'Government'}`, poiText, speakIt: true });
      }
    });

    // AI speech controls
    $('btn-ai-play-pause').addEventListener('click', () => {
      if (state.aiIsPlaying) {
        VoiceEngine.stop();
        state.aiIsPaused = true;
        state.speechPaused = true;
        $('btn-ai-play-pause').textContent = 'Resume AI';
        $('ai-status-text').textContent = 'AI paused.';
      } else {
        state.aiIsPaused = false;
        state.speechPaused = false;
        const startIdx = state.aiCurrentSentenceIdx >= state.aiSentences.length - 1 ? 0 : state.aiCurrentSentenceIdx;
        if (startIdx === 0) state.speechElapsedSec = 0;
        $('btn-ai-play-pause').textContent = 'Pause AI';
        $('ai-status-text').textContent = 'AI speaking...';
        if (!state.speechTimerInterval) startSpeechClock();
        VoiceEngine.playSentences(state.aiSentences, startIdx, {
          pregenUrls: state.pregenAi?.roleId === state.lineup[state.activeTurnIndex] ? state.pregenAi.audioUrls : null,
          onSentence: () => { renderAiSentences(); updateSpeechTimerUI(); },
          onComplete: () => handleAiSpeechFinished()
        });
      }
    });
    $('btn-ai-raise-poi').addEventListener('click', openHumanAskPoiModal);
    $('btn-ai-toggle-subs').addEventListener('click', () => {
      state.hideAiSubs = !state.hideAiSubs;
      $('toggle-hide-ai-subs').checked = state.hideAiSubs;
      syncAiSubtitleModeUI();
    });
    $('btn-ai-reveal-after').addEventListener('click', () => {
      state.aiTranscriptRevealed = true;
      syncAiSubtitleModeUI();
    });
    $('chamber-ai-rate').addEventListener('change', (e) => {
      state.aiRate = Number(e.target.value);
      $('ai-rate-slider').value = String(state.aiRate);
      $('ai-rate-value').textContent = `${state.aiRate.toFixed(2)}×`;
      VoiceEngine.setRate(state.aiRate);
    });
    $('btn-ai-next-speaker').addEventListener('click', finishAITurn);

    // POI Mic Dictation (with en-PH -> en-US fallback, error surfacing & mic-route cleanup)
    const startPoiDictation = (lang = 'en-PH', isRetry = false) => {
      const SR = SpeechCaptureEngine.getSpeechRecognitionCtor();
      if (!SR) {
        $('poi-mic-status').textContent = 'SpeechRecognition unavailable in this browser — please use Chrome/Edge or type above.';
        return;
      }

      // Free any active SpeechRecognition or SpeechSynthesis before claiming mic route
      if (SpeechCaptureEngine.recognition) {
        try { SpeechCaptureEngine.recognition.abort(); } catch {}
      }
      if ('speechSynthesis' in window) {
        try { speechSynthesis.cancel(); } catch {}
      }
      stopPoiDictation('');

      const baseText = $('poi-human-input').value.trim();
      let retryScheduled = false;
      const rec = new SR();
      rec.lang = lang;
      rec.continuous = true;
      rec.interimResults = true;

      rec.onstart = () => {
        state.poiDictating = true;
        $('btn-poi-mic-toggle').textContent = 'Stop Dictation';
        $('poi-mic-status').textContent = `Listening (${lang})… speak your POI now`;
      };

      rec.onresult = (ev) => {
        let txt = '';
        for (let i = 0; i < ev.results.length; i++) txt += ev.results[i][0].transcript + ' ';
        const spoken = txt.trim();
        $('poi-human-input').value = baseText ? `${baseText} ${spoken}`.trim() : spoken;
      };

      rec.onerror = (e) => {
        const code = e?.error || 'unknown';
        if ((code === 'language-not-supported' || code === 'aborted') && lang === 'en-PH' && !isRetry) {
          retryScheduled = true;
          $('poi-mic-status').textContent = 'Switching POI mic to en-US…';
          setTimeout(() => {
            if (state.poiActive && !$('poi-human-ask-state').classList.contains('hidden')) {
              startPoiDictation('en-US', true);
            }
          }, 200);
          return;
        }
        if (code === 'not-allowed' || code === 'service-not-allowed') {
          $('poi-mic-status').textContent = 'Mic permission blocked — allow microphone in browser settings (lock icon) or type your POI.';
        } else if (code === 'audio-capture') {
          $('poi-mic-status').textContent = 'No microphone detected — check your mic or type your POI.';
        } else if (code === 'network') {
          $('poi-mic-status').textContent = 'Browser speech-to-text requires internet — type your POI below.';
        } else if (code === 'no-speech') {
          $('poi-mic-status').textContent = 'No speech detected yet — speak closer to the mic or tap again.';
        } else {
          $('poi-mic-status').textContent = `Mic error: ${code} — you can still type your POI.`;
        }
      };

      rec.onend = () => {
        if (retryScheduled) return;
        state.poiDictating = false;
        $('btn-poi-mic-toggle').textContent = 'Dictate POI (Mic)';
      };

      state.poiRecognition = rec;
      state.poiDictating = true;
      $('btn-poi-mic-toggle').textContent = 'Stop Dictation';
      $('poi-mic-status').textContent = `Starting mic (${lang})…`;

      try {
        rec.start();
      } catch (err) {
        if (!isRetry) {
          retryScheduled = true;
          setTimeout(() => startPoiDictation(lang, true), 220);
        } else {
          state.poiDictating = false;
          $('btn-poi-mic-toggle').textContent = 'Dictate POI (Mic)';
          $('poi-mic-status').textContent = `Could not start mic: ${err?.message || 'unknown error'} — type your POI above.`;
        }
      }
    };

    $('btn-poi-mic-toggle').addEventListener('click', () => {
      if (state.poiDictating) {
        stopPoiDictation('Stopped');
        return;
      }
      startPoiDictation('en-PH', false);
    });

    // Adjudication actions
    $('btn-rerun-ai-adj').addEventListener('click', () => {
      if (!GeminiClient.hasKey()) {
        $('btn-open-api-modal').click();
        showToast('Add your Gemini API key to run full AI adjudication.', 'warn');
        return;
      }
      runAdjudication();
    });
    $('btn-export-md').addEventListener('click', exportMarkdownReport);
    $('btn-export-pdf').addEventListener('click', () => window.print());
    $('btn-practice-again').addEventListener('click', () => switchView('setup'));

    // Close modals on backdrop click or Escape
    ['api-modal', 'playbook-modal', 'advanced-modal', 'motion-modal'].forEach(id => {
      $(id).addEventListener('click', (e) => { if (e.target.id === id) $(id).classList.add('hidden'); });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        $('api-modal').classList.add('hidden');
        $('playbook-modal').classList.add('hidden');
        $('advanced-modal').classList.add('hidden');
        $('motion-modal').classList.add('hidden');
        $('prep-editor-card')?.classList.remove('board-expanded');
        if ($('btn-prep-expand-board')) $('btn-prep-expand-board').textContent = '⤢ Expand';
        $('chamber-notes-card')?.classList.remove('board-expanded');
        if ($('btn-chamber-expand-board')) $('btn-chamber-expand-board').textContent = '⤢ Expand';
        closeChamberDrawer();
      }
    });
  }

  let deferredInstallPrompt = null;

  function registerPWA() {
    if ('serviceWorker' in navigator && /^https?:$/.test(window.location.protocol)) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js', { scope: './' })
          .catch(() => { /* ignore registration errors in unsupported contexts */ });
      });
    }

    const installBtn = $('btn-install-pwa');
    window.addEventListener('beforeinstallprompt', (event) => {
      event.preventDefault();
      deferredInstallPrompt = event;
      if (installBtn) installBtn.classList.remove('hidden');
    });

    if (installBtn) {
      installBtn.addEventListener('click', async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        try { await deferredInstallPrompt.userChoice; } catch {}
        deferredInstallPrompt = null;
        installBtn.classList.add('hidden');
      });
    }

    window.addEventListener('appinstalled', () => {
      deferredInstallPrompt = null;
      if (installBtn) installBtn.classList.add('hidden');
      showToast('ASPAR Chamber installed for offline practice!', 'ok');
    });
  }

  function init() {
    updateApiStatusUI();
    renderLineupUI();
    renderMotionsDropdown();
    updatePoiRulePreview();
    updateArenaSummary();
    SpeechSynthEngine.loadVoices();
    if ('speechSynthesis' in window) {
      speechSynthesis.onvoiceschanged = () => SpeechSynthEngine.loadVoices();
    }
    wireEvents();
    registerPWA();
  }

    if (typeof document !== 'undefined') {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
      } else {
        init();
      }
    }

  // Expose minimal read-only verification hook on Node/browser global if needed
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      CORE_FRAMEWORKS, SPEAKER_ROLES, PHRASE_BANK, LOGICAL_FALLACIES, MOTIONS_BANK,
      GeminiClient, OfflineEngine, normalizeModelName,
      buildLineupOrder, computeProtectedSeconds, computeOvertimePenalty,
      detectUsedPhrases, detectVoicePoiDecline, classifyPauseGap,
      countFillers, mergeFillerCounts, sanitizeSpokenSpeech, normalizeBallot,
      shouldPregenerateAiSeat
    };
  }
})();
