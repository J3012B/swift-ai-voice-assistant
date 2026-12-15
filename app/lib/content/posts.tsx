import React from "react";
import Link from "next/link";

export type Post = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  date: string;
  readingTime: string;
  content: React.ReactNode;
};

const post1Content = (
  <div className="space-y-6">
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      Talking to your computer used to mean barking commands at Siri or dictating text into a box. In 2026, it means something entirely different — having a real back-and-forth conversation with an AI that can actually see what&apos;s on your screen and help you get things done. This guide walks you through exactly how to do that.
    </p>

    <h2 className="text-2xl font-bold mt-8">What Does &quot;Talking to Your Computer&quot; Actually Mean Now?</h2>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      The old version was dictation: you speak, text appears. Useful, but limited. The new version is a genuine conversation: you ask a question out loud, the AI responds (also out loud), you follow up, it adapts. The AI has context about what you&apos;re doing — what apps are open, what&apos;s on your screen, what you were working on five minutes ago.
    </p>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      This is the difference between a transcription service and an actual assistant. One records your words. The other thinks with you.
    </p>

    <h2 className="text-2xl font-bold mt-8">Step 1: Pick the Right Tool for the Job</h2>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      Not all &quot;AI voice&quot; tools are created equal. There are three broad categories:
    </p>
    <ul className="list-disc list-inside space-y-2 text-neutral-600 dark:text-neutral-400 leading-relaxed">
      <li><strong className="text-neutral-900 dark:text-white">Voice dictation tools</strong> (SuperWhisper, Wispr Flow) — transcribe your speech to text. Great for writing. Not for conversations.</li>
      <li><strong className="text-neutral-900 dark:text-white">Keyboard-driven AI launchers</strong> (Raycast AI) — let you type prompts quickly. Keyboard-first, not voice-first.</li>
      <li><strong className="text-neutral-900 dark:text-white">Screen-aware voice assistants</strong> (<Link href="/" className="text-neutral-900 dark:text-white underline underline-offset-2">Talk To Your Computer</Link>) — have full voice conversations and can see your screen in real time.</li>
    </ul>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      If you want to talk to your computer and have it actually understand your context — what you&apos;re looking at, what problem you&apos;re solving — you need the third category.
    </p>

    <h2 className="text-2xl font-bold mt-8">Step 2: Set Up Screen Sharing</h2>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      For a truly context-aware experience, you want an AI that can see your screen. With Talk To Your Computer, this works entirely in your browser — no app to install, no system permissions to configure beyond what Chrome already asks for.
    </p>
    <ol className="list-decimal list-inside space-y-2 text-neutral-600 dark:text-neutral-400 leading-relaxed">
      <li>Open <Link href="/" className="text-neutral-900 dark:text-white underline underline-offset-2">talktoyour.computer</Link> in Chrome or Edge</li>
      <li>Click &quot;Share Screen&quot; when prompted — you can share your full desktop, a specific app window, or a browser tab</li>
      <li>Grant microphone access when asked</li>
      <li>You&apos;re ready — the AI can now see what you&apos;re working on</li>
    </ol>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      The screen sharing runs locally in your browser. The AI receives frames from your screen combined with your voice, so it has real context — not just your words in a vacuum.
    </p>

    <h2 className="text-2xl font-bold mt-8">Step 3: Start a Real Conversation</h2>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      Once you&apos;re set up, just start talking. You don&apos;t need to phrase things perfectly. Some examples of what actually works:
    </p>
    <ul className="list-disc list-inside space-y-2 text-neutral-600 dark:text-neutral-400 leading-relaxed">
      <li>&quot;What is this error message saying?&quot; — while looking at a terminal</li>
      <li>&quot;Can you summarize the key points in this article?&quot; — while reading something in your browser</li>
      <li>&quot;Walk me through what this code does&quot; — while looking at a file in your editor</li>
      <li>&quot;I&apos;m trying to figure out why this chart looks wrong&quot; — while in a spreadsheet</li>
      <li>&quot;How do I do this faster?&quot; — while working in any app</li>
    </ul>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      The AI sees what you&apos;re looking at, so you can speak naturally without having to copy-paste content or describe everything in detail. The context is already there.
    </p>

    <h2 className="text-2xl font-bold mt-8">Step 4: Use Follow-Up Questions</h2>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      The real power of voice conversation is iteration. You can ask a follow-up without restating all the context:
    </p>
    <ul className="list-disc list-inside space-y-2 text-neutral-600 dark:text-neutral-400 leading-relaxed">
      <li>&quot;Can you explain that more simply?&quot;</li>
      <li>&quot;What would happen if I changed this part?&quot;</li>
      <li>&quot;Give me an example of how I&apos;d use this&quot;</li>
      <li>&quot;What are the risks of doing it this way?&quot;</li>
    </ul>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      Each response builds on what came before. This is what makes voice conversations fundamentally different from one-shot text prompts — the AI holds the thread of what you&apos;re working through together.
    </p>

    <h2 className="text-2xl font-bold mt-8">Tips for Getting Better Results</h2>
    <ul className="list-disc list-inside space-y-2 text-neutral-600 dark:text-neutral-400 leading-relaxed">
      <li><strong className="text-neutral-900 dark:text-white">Be direct, not polite.</strong> &quot;Explain this error&quot; works better than &quot;Could you perhaps help me understand what might be causing this issue.&quot;</li>
      <li><strong className="text-neutral-900 dark:text-white">Give it something to look at.</strong> Have the relevant content on screen before you ask. If you&apos;re asking about a document, open it first.</li>
      <li><strong className="text-neutral-900 dark:text-white">Use it for thinking out loud.</strong> AI voice assistants are surprisingly good as a rubber duck — talk through a problem and let the AI reflect it back.</li>
      <li><strong className="text-neutral-900 dark:text-white">Ask for options, not just answers.</strong> &quot;What are three ways I could approach this?&quot; gives you more to work with than a single answer.</li>
    </ul>

    <h2 className="text-2xl font-bold mt-8">Frequently Asked Questions</h2>

    <h3 className="text-xl font-semibold mt-6">Does talking to your computer require any special hardware?</h3>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      No. Any computer with a microphone — which is every modern laptop — will work. A headset or earbuds improves audio quality slightly but is not required. The AI is doing the heavy lifting, not your hardware.
    </p>

    <h3 className="text-xl font-semibold mt-6">Is it private? Can the AI see passwords or sensitive content?</h3>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      You control what the AI sees. With browser-based tools like Talk To Your Computer, you choose which window or tab to share. You can share just one app window and the AI will only see that. If you&apos;re entering a password, switch to a different window or pause the session.
    </p>

    <h3 className="text-xl font-semibold mt-6">What&apos;s the difference between this and asking ChatGPT in a text box?</h3>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      Two things: speed and context. Voice is 3-4x faster than typing for most people. And with screen sharing, you skip the copy-paste step entirely — the AI already sees what you&apos;re working on. For repetitive or in-context work, this adds up to a significant productivity difference.
    </p>

    <h3 className="text-xl font-semibold mt-6">Does it work on Windows, not just Mac?</h3>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      Browser-based tools like Talk To Your Computer work on any OS — Windows, Mac, Linux, Chromebook. Because it runs in the browser, there&apos;s nothing to install and no platform lock-in. Mac-specific tools like SuperWhisper and Wispr Flow require a Mac.
    </p>

    <h3 className="text-xl font-semibold mt-6">Is there a free way to try this before paying?</h3>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      Yes. Talk To Your Computer has a free tier with 5 interactions — no credit card required. You can get a real sense of what screen-aware voice conversations feel like before deciding if it&apos;s worth $19/month for unlimited access.
    </p>
  </div>
);

const post2Content = (
  <div className="space-y-6">
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      The market for AI voice tools on Mac has exploded over the past couple of years, and the options are genuinely different from each other — not just in features, but in philosophy. Some are focused on dictation. Some are keyboard-driven launchers that happen to support voice. And one is built entirely around having real voice conversations with an AI that can see your screen.
    </p>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      Here&apos;s an honest breakdown of the main contenders in 2026, and which use case each one actually serves.
    </p>

    <h2 className="text-2xl font-bold mt-8">1. SuperWhisper — Best Pure Voice Dictation</h2>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      SuperWhisper is a Mac app built on OpenAI&apos;s Whisper transcription model. It lives in your menu bar, you press a hotkey, talk, and your words get transcribed and dropped wherever your cursor is. The transcription quality is genuinely excellent — one of the best available.
    </p>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      <strong className="text-neutral-900 dark:text-white">Good for:</strong> Writers, developers, and anyone who wants to compose text by speaking instead of typing. It handles technical vocabulary, punctuation commands, and custom vocabulary well. If you want to write faster by dictating, SuperWhisper is hard to beat.
    </p>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      <strong className="text-neutral-900 dark:text-white">Not good for:</strong> Actual conversations with AI, or anything requiring the AI to understand your current context. SuperWhisper transcribes; it doesn&apos;t think. It doesn&apos;t see your screen, doesn&apos;t respond back with voice, and doesn&apos;t hold a conversational thread. It&apos;s a one-way input tool.
    </p>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      <strong className="text-neutral-900 dark:text-white">Pricing:</strong> Paid subscription, Mac only. No free tier.
    </p>

    <h2 className="text-2xl font-bold mt-8">2. Wispr Flow — Best AI-Assisted Dictation</h2>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      Wispr Flow takes the dictation concept a step further by adding AI to the transcription. It doesn&apos;t just transcribe your speech verbatim — it cleans it up, formats it appropriately for the context (a Slack message sounds different from a formal email), and handles filler words. It also integrates across your apps so the polished output appears wherever you&apos;re typing.
    </p>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      <strong className="text-neutral-900 dark:text-white">Good for:</strong> Professionals who write a lot across multiple apps — email, Slack, documents, code comments. The AI formatting layer is genuinely useful if you speak in a stream-of-consciousness way and want the output to be polished.
    </p>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      <strong className="text-neutral-900 dark:text-white">Not good for:</strong> The same limitations as SuperWhisper — it&apos;s still fundamentally dictation, not conversation. Wispr Flow can&apos;t see your screen or respond to you. You speak at it, not with it. If you want the AI to help you think through a problem in real time, this won&apos;t do it.
    </p>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      <strong className="text-neutral-900 dark:text-white">Pricing:</strong> Subscription-based, Mac only. Free tier available with limits.
    </p>

    <h2 className="text-2xl font-bold mt-8">3. Raycast AI — Best Keyboard-Driven AI Launcher</h2>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      Raycast is a Mac launcher app (think Spotlight replacement) that has deeply integrated AI capabilities. You can open Raycast with a hotkey, type a prompt, and get AI-generated responses, run extensions, control your system, and more. The AI features include chat, text generation, and integrations with dozens of tools.
    </p>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      <strong className="text-neutral-900 dark:text-white">Good for:</strong> Power users who live on keyboard shortcuts and want fast AI access without leaving their workflow. Raycast is exceptional as a productivity multiplier for keyboard-centric work. The extension ecosystem is vast.
    </p>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      <strong className="text-neutral-900 dark:text-white">Not good for:</strong> Voice-first use. Raycast is fundamentally a keyboard tool — voice is an afterthought, not the primary interface. It also doesn&apos;t see your screen in the way a screen-aware assistant does. If you want to say &quot;what&apos;s going on with this error?&quot; while looking at a terminal, Raycast isn&apos;t the tool.
    </p>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      <strong className="text-neutral-900 dark:text-white">Pricing:</strong> Free base tier. Raycast AI requires a paid Pro plan. Mac only.
    </p>

    <h2 className="text-2xl font-bold mt-8">4. Talk To Your Computer — Best for Screen-Aware Voice Conversations</h2>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      Talk To Your Computer is built around a different premise: what if you could have a real voice conversation with an AI that can see exactly what&apos;s on your screen? No typing, no copy-pasting context, no describing what you&apos;re looking at. Just talk, and the AI already knows.
    </p>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      <strong className="text-neutral-900 dark:text-white">Good for:</strong> Developers debugging code, anyone working through complex documents or data, people learning new tools, or anyone who wants a thinking partner they can speak to in real time. The combination of voice conversation and screen context is uniquely powerful for problem-solving work.
    </p>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      <strong className="text-neutral-900 dark:text-white">Not good for:</strong> Pure dictation use cases — if you just want to write by speaking, SuperWhisper or Wispr Flow are better fits. Talk To Your Computer is optimized for conversations, not text input.
    </p>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      <strong className="text-neutral-900 dark:text-white">Pricing:</strong> Free tier (5 interactions, no credit card). $19/month for unlimited. Works on any OS — no installation required.
    </p>

    <h2 className="text-2xl font-bold mt-8">The Verdict: Which One Should You Use?</h2>
    <div className="space-y-3 text-neutral-600 dark:text-neutral-400 leading-relaxed">
      <p><strong className="text-neutral-900 dark:text-white">Use SuperWhisper</strong> if you want to write faster by dictating. It&apos;s the best pure transcription tool on Mac.</p>
      <p><strong className="text-neutral-900 dark:text-white">Use Wispr Flow</strong> if you dictate across many different apps and want polished, context-aware output automatically.</p>
      <p><strong className="text-neutral-900 dark:text-white">Use Raycast AI</strong> if you&apos;re a keyboard power user who wants fast AI access as part of your existing launcher workflow.</p>
      <p><strong className="text-neutral-900 dark:text-white">Use Talk To Your Computer</strong> if you want to actually converse with an AI that understands what you&apos;re working on. Especially if you spend time problem-solving, debugging, learning, or navigating complex content.</p>
    </div>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      These tools aren&apos;t necessarily in competition — you might use Wispr Flow for writing and Talk To Your Computer for problem-solving sessions. But if you can only pick one and your primary use case is &quot;I want an AI I can talk to that actually understands my work,&quot; the answer is clear.
    </p>
  </div>
);

const post3Content = (
  <div className="space-y-6">
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      Most AI assistants are context-blind. You type a question, they answer the question. They have no idea what you were doing five seconds ago, what&apos;s on your screen, or what you&apos;re actually trying to accomplish. You have to describe your situation in text before you can get help with it.
    </p>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      A screen-aware AI assistant breaks this constraint. It sees what you see, in real time, and can participate in your work rather than just respond to isolated prompts. This sounds like a small change. It isn&apos;t.
    </p>

    <h2 className="text-2xl font-bold mt-8">What Screen-Aware Actually Means</h2>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      A screen-aware AI assistant has access to visual frames from your display as part of its context window. When you ask a question, the AI isn&apos;t just processing your words — it&apos;s processing your words plus a real-time view of what&apos;s in front of you.
    </p>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      This means you can ask questions like &quot;what does this mean?&quot; or &quot;why isn&apos;t this working?&quot; without having to explain what &quot;this&quot; refers to. The AI already sees it. This is the closest thing to having a knowledgeable colleague sitting next to you — one who can glance at your screen and actually engage with what you&apos;re doing.
    </p>

    <h2 className="text-2xl font-bold mt-8">Why Regular AI Falls Short</h2>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      Standard AI tools — ChatGPT, Claude.ai, Gemini — are powerful, but they require you to bring the context to them. If you hit an error in your code, you copy the error. You paste the relevant code. You describe the problem. You submit the prompt. Then you wait for the response, go back to your editor, try it, and repeat.
    </p>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      This context-switching cost adds up. Research on attention and flow suggests that even brief interruptions — the kind of interruption involved in switching tabs to type a prompt — can cost 15-20 minutes of recovered focus. If you&apos;re doing this twenty times a day, you&apos;re spending a lot of cognitive energy just on the mechanics of asking for help.
    </p>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      Screen-aware AI eliminates this entirely. You stay in your tool. You talk. The AI already has the context. You stay in flow.
    </p>

    <h2 className="text-2xl font-bold mt-8">Real-World Use Cases</h2>

    <h3 className="text-xl font-semibold mt-6">Debugging Code</h3>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      You&apos;re looking at an error in your terminal. Instead of copying the stack trace and pasting it into a chat window, you just say &quot;what&apos;s this error and how do I fix it?&quot; The AI sees the terminal, reads the error, understands the context, and explains. Then you can follow up: &quot;what if I don&apos;t want to refactor that part?&quot; or &quot;show me what the fixed version looks like.&quot;
    </p>

    <h3 className="text-xl font-semibold mt-6">Reading Complex Documents</h3>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      Legal documents, technical specifications, research papers, financial reports — dense material that takes time to parse. With a screen-aware AI, you can work through it conversationally. &quot;What does this clause actually mean for me?&quot; or &quot;Summarize the key risks in this section.&quot; The AI is reading alongside you, not waiting for you to copy the relevant paragraph.
    </p>

    <h3 className="text-xl font-semibold mt-6">Learning New Software</h3>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      Every time you encounter a new tool, there&apos;s a learning curve. A screen-aware assistant turns that into a guided walkthrough. &quot;I&apos;m looking at this settings panel — what does each option do?&quot; or &quot;I want to do X in this app, where should I look?&quot; The AI sees the actual UI you&apos;re working with, not a generic description of the software.
    </p>

    <h3 className="text-xl font-semibold mt-6">Data and Spreadsheets</h3>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      You&apos;re looking at a spreadsheet or dashboard and something looks off. &quot;Why does this chart look weird?&quot; or &quot;Can you spot the outlier in this data?&quot; Instead of exporting data, formatting it, and pasting it into a prompt, you just ask. The AI analyzes what it sees and responds.
    </p>

    <h3 className="text-xl font-semibold mt-6">Multitasking Support</h3>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      Browser-based screen-aware AI like Talk To Your Computer runs in a small window while you work in other applications. It&apos;s always there, always watching, ready to help the moment you have a question. You don&apos;t need to switch focus — you just speak.
    </p>

    <h2 className="text-2xl font-bold mt-8">How Talk To Your Computer Does This</h2>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      <Link href="/" className="text-neutral-900 dark:text-white underline underline-offset-2">Talk To Your Computer</Link> combines browser-based screen sharing with real-time voice conversation. When you share your screen, the AI receives visual frames as part of its context. When you speak, your voice is processed alongside those frames. The result is an AI that can genuinely see and respond to what you&apos;re working on.
    </p>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      Crucially, this happens in a voice conversation — not a chat window. You speak, the AI speaks back. You follow up, it adapts. This conversational modality is faster than typing for most people, and it keeps your hands free to work in the applications you&apos;re actually using.
    </p>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      Because it&apos;s browser-based, there&apos;s nothing to install. It works on Windows, Mac, Linux — any desktop with a modern browser. You choose which window to share, so you control what the AI can see.
    </p>

    <h2 className="text-2xl font-bold mt-8">The Bigger Picture</h2>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      Screen-aware AI is part of a broader shift from AI as a tool you use to AI as a presence in your workflow. The best version of this isn&apos;t an AI that answers questions when you remember to ask — it&apos;s one that&apos;s available, contextually informed, and easy to talk to whenever a question arises.
    </p>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      We&apos;re still early in this. The models are getting better, the latency is dropping, and the friction of using AI during real work is shrinking. Screen awareness is a foundational piece of what makes AI genuinely useful in context — not just a powerful tool you occasionally visit, but something that&apos;s actually present when you need it.
    </p>
    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
      If you haven&apos;t tried it yet, <Link href="/" className="text-neutral-900 dark:text-white underline underline-offset-2">Talk To Your Computer</Link> has a free tier — 5 interactions, no credit card required. It takes about 30 seconds to go from nothing to having an AI conversation about whatever is on your screen. That&apos;s the fastest way to understand what &quot;screen-aware&quot; actually means in practice.
    </p>
  </div>
);

const P = "text-neutral-600 dark:text-neutral-400 leading-relaxed";
const LINK = "text-neutral-900 dark:text-white underline underline-offset-2";
const STRONG = "text-neutral-900 dark:text-white";

const post4Content = (
  <div className="space-y-6">
    <p className={P}>
      On December 14, 2026, OpenAI announced Skydive: a new mode in the ChatGPT desktop app for Mac that lets you control your computer by talking to it. You say what you want, out loud or by typing, and Skydive clicks, types and moves through your apps to do it, fast enough that it feels like working alongside someone rather than waiting on a bot. OpenAI&apos;s tagline sums it up: &quot;You speak. Skydive does.&quot;
    </p>
    <p className={P}>
      This guide covers what OpenAI Skydive is, how it works, who can use it today, what it costs in usage, how it handles privacy, and what to use instead if you&apos;re on Windows, on a free or Plus plan, or in Europe.
    </p>

    <h2 className="text-2xl font-bold mt-8">What Is OpenAI Skydive?</h2>
    <p className={P}>
      Skydive is a computer-use agent built into the ChatGPT app for macOS. OpenAI describes it as &quot;a new interface for your computer that turns words into actions.&quot; It can see your screen, move the mouse, click, type and navigate between apps and files, all while you keep talking to it.
    </p>
    <p className={P}>
      ChatGPT could already operate a computer before Skydive, but slowly. The old approach took a screenshot, sent it to the model, waited for a decision, acted, then took another screenshot to check the result. Skydive replaces that loop with a live video feed of your whole desktop, so the model sees the screen continuously, including while it&apos;s acting. Your voice also goes straight into the model as audio rather than being transcribed first.
    </p>
    <p className={P}>
      The launch follows OpenAI&apos;s acquisition of Sky, a Mac AI app built by Ari Weinstein and Conrad Kramer, the duo behind Workflow, which Apple bought in 2017 and turned into Shortcuts.
    </p>

    <h2 className="text-2xl font-bold mt-8">How Fast Is Skydive?</h2>
    <p className={P}>
      Speed is the headline. OpenAI quotes three different numbers, which measure different things:
    </p>
    <ul className="list-disc list-inside space-y-2 text-neutral-600 dark:text-neutral-400 leading-relaxed">
      <li><strong className={STRONG}>Overall:</strong> &quot;over 10× faster&quot; than ChatGPT&apos;s existing computer use.</li>
      <li><strong className={STRONG}>Response time</strong> (how quickly it notices something new on screen and clicks): 17× faster on the Default tier and 26× faster on the Fastest tier, compared with existing computer use running GPT-6.1 Terra on the Fast tier.</li>
      <li><strong className={STRONG}>Whole tasks:</strong> on the OSWorld 2.1 benchmark, about 2 minutes per task instead of 11, over 5× faster, at similar accuracy.</li>
    </ul>
    <p className={P}>
      There is still a ceiling. Skydive has to wait for apps and websites to load like anyone else, and OpenAI notes that slow pages and some apps limit how fast it can go.
    </p>

    <h2 className="text-2xl font-bold mt-8">How to Use Skydive in ChatGPT</h2>
    <ol className="list-decimal list-inside space-y-2 text-neutral-600 dark:text-neutral-400 leading-relaxed">
      <li><strong className={STRONG}>Update the ChatGPT desktop app for Mac</strong> to the latest version.</li>
      <li><strong className={STRONG}>Click the Skydive icon</strong> at the bottom left of the app, next to your profile. After the first time, you can also start a session from the Skydive icon in the Dock or with a keyboard shortcut.</li>
      <li><strong className={STRONG}>Say or type what you want.</strong> You can switch between voice and text in the same session, and Skydive can start on the first step while you&apos;re still explaining the rest.</li>
      <li><strong className={STRONG}>Watch and steer.</strong> Skydive answers by voice, on-screen text, and drawings on an overlay above your screen. For example, it can circle the button you need while teaching you a photo-editing technique. You can also slow the cursor down to follow along, or speed it up.</li>
      <li><strong className={STRONG}>Take over any time.</strong> Moving your mouse overrides Skydive. To stop it, use the on-screen stop button, press Escape twice, or press the start shortcut again.</li>
    </ol>

    <h2 className="text-2xl font-bold mt-8">Who Can Use Skydive? Availability and Limits</h2>
    <p className={P}>
      Skydive started rolling out on December 14, 2026, in the ChatGPT desktop app for macOS only. It&apos;s available to:
    </p>
    <ul className="list-disc list-inside space-y-2 text-neutral-600 dark:text-neutral-400 leading-relaxed">
      <li><strong className={STRONG}>ChatGPT Pro</strong> users outside the EEA, the UK and Switzerland</li>
      <li><strong className={STRONG}>Business Premium</strong> users everywhere</li>
    </ul>
    <p className={P}>
      It is <strong className={STRONG}>not</strong> available on Free, Go or Plus plans, on Windows, or to Pro users in Europe yet. OpenAI says it&apos;s working on Windows and on bringing it to Pro users in those regions &quot;soon&quot;, but hasn&apos;t given a date.
    </p>
    <p className={P}>
      Skydive draws on your shared ChatGPT and Codex usage limits whenever it&apos;s acting or listening. OpenAI&apos;s estimate of how far a full weekly allowance goes if you spend it all on Skydive:
    </p>
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-800">
        <thead className="bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-white">
          <tr><th className="p-3">Plan</th><th className="p-3">Skydive time per week</th></tr>
        </thead>
        <tbody>
          <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="p-3">Pro 100</td><td className="p-3">~5 hours</td></tr>
          <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="p-3">Pro 200</td><td className="p-3">~10 hours</td></tr>
          <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="p-3">Pro 500 (Default speed)</td><td className="p-3">~25 hours</td></tr>
          <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="p-3">Pro 500 (Fastest speed)</td><td className="p-3">~2.7 hours</td></tr>
          <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="p-3">Business Premium</td><td className="p-3">~5 hours</td></tr>
        </tbody>
      </table>
    </div>
    <p className={P}>
      The Fastest tier is only for Pro 500 and burns through the allowance about nine times quicker, so it&apos;s worth saving for moments where speed really matters.
    </p>

    <h2 className="text-2xl font-bold mt-8">Is Skydive Safe? Privacy and Safeguards</h2>
    <p className={P}>
      Handing an AI your whole desktop is a big step, and OpenAI has put several guardrails in place:
    </p>
    <ul className="list-disc list-inside space-y-2 text-neutral-600 dark:text-neutral-400 leading-relaxed">
      <li><strong className={STRONG}>Confirmation before risky actions.</strong> Skydive pauses for a few seconds and asks you to review before things like sending a message or permanently deleting files.</li>
      <li><strong className={STRONG}>Real-time checks.</strong> Safety systems review what Skydive is about to say or do, and can block it before it happens.</li>
      <li><strong className={STRONG}>You come first.</strong> Your mouse and keyboard always take priority over the agent.</li>
      <li><strong className={STRONG}>No stored video or audio.</strong> OpenAI says screen images, video and microphone audio are never stored or retained. It may keep a transcript of what you said, a text summary of what was on screen, and, if a safety check is triggered, a record of Skydive&apos;s actions.</li>
    </ul>
    <p className={P}>
      One thing to keep in mind: Skydive streams your <em>entire</em> desktop, not a single window. Close anything you don&apos;t want the model to see before you start a session.
    </p>

    <h2 className="text-2xl font-bold mt-8">What Skydive Is Good For</h2>
    <p className={P}>
      Skydive is at its best on tasks that are easy to describe but tedious to click through: filling in forms, moving data between apps, tidying files, changing settings buried three menus deep, or doing the same thing across many documents. It&apos;s also a strong teacher. Because it can draw on screen, you can ask it to show you how to do something rather than do it for you.
    </p>
    <p className={P}>
      Accessibility is a big deal here too. For people who find typing or using a mouse hard, being able to run a whole computer by voice, at roughly human speed, is a real change.
    </p>

    <h2 className="text-2xl font-bold mt-8">Skydive Alternatives: Windows, Free Plans and Europe</h2>
    <p className={P}>
      If you&apos;re not on a Mac, not on Pro or Business Premium, or you&apos;re in the EEA, UK or Switzerland, you can&apos;t use Skydive yet. Here&apos;s what to use depending on what you actually want:
    </p>
    <p className={P}>
      <strong className={STRONG}>If you want the AI to do the work for you:</strong> you&apos;ll need a computer-use agent. ChatGPT&apos;s older (slower) computer use and agent features are on more plans, and other AI labs offer computer-use agents as well. Expect the screenshot-by-screenshot pace that Skydive was built to replace.
    </p>
    <p className={P}>
      <strong className={STRONG}>If you want to talk to an AI that sees your screen and helps you do it yourself:</strong> <Link href="/" className={LINK}>Talk To Your Computer</Link> runs in your browser on Windows, Mac, Linux and Chromebook, with nothing to install. You share a window, start talking, and the AI answers out loud with your screen as context. It doesn&apos;t click for you; it works like a knowledgeable colleague looking over your shoulder. That makes it a good fit for <Link href="/learn" className={LINK}>learning new software</Link>, debugging, or working through complex documents, and since you choose which window to share, the AI only sees that window.
    </p>
    <p className={P}>
      <strong className={STRONG}>If you just want to type with your voice:</strong> dictation tools like SuperWhisper and Wispr Flow are the better choice. See our <Link href="/blog/best-ai-voice-assistant-for-mac" className={LINK}>comparison of AI voice assistants for Mac</Link>.
    </p>

    <h2 className="text-2xl font-bold mt-8">Skydive vs. Talk To Your Computer</h2>
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-800">
        <thead className="bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-white">
          <tr><th className="p-3"></th><th className="p-3">OpenAI Skydive</th><th className="p-3">Talk To Your Computer</th></tr>
        </thead>
        <tbody>
          <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="p-3 font-medium">What it does</td><td className="p-3">Controls your computer for you</td><td className="p-3">Talks you through it, seeing your screen</td></tr>
          <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="p-3 font-medium">Platforms</td><td className="p-3">macOS (ChatGPT desktop app)</td><td className="p-3">Any OS, in the browser</td></tr>
          <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="p-3 font-medium">What the AI sees</td><td className="p-3">Your whole desktop</td><td className="p-3">Only the window or tab you share</td></tr>
          <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="p-3 font-medium">Plans</td><td className="p-3">ChatGPT Pro (outside EEA/UK/CH), Business Premium</td><td className="p-3">Free plan, or $19/month unlimited</td></tr>
          <tr className="border-t border-neutral-200 dark:border-neutral-800"><td className="p-3 font-medium">Best for</td><td className="p-3">Hands-off task execution</td><td className="p-3">Learning, problem-solving, staying in control</td></tr>
        </tbody>
      </table>
    </div>
    <p className={P}>
      They work well together. Skydive is the better pick when you want a task done and don&apos;t need to learn how. A screen-aware voice assistant is the better pick when you want to understand what&apos;s going on, keep your hands on the controls, or you simply can&apos;t get Skydive yet.
    </p>

    <h2 className="text-2xl font-bold mt-8">Frequently Asked Questions</h2>

    <h3 className="text-xl font-semibold mt-6">Is OpenAI Skydive free?</h3>
    <p className={P}>
      No. At launch Skydive is only for ChatGPT Pro users (outside the EEA, UK and Switzerland) and Business Premium users. Free, Go and Plus plans don&apos;t include it.
    </p>

    <h3 className="text-xl font-semibold mt-6">Is Skydive available on Windows?</h3>
    <p className={P}>
      Not yet. It launched in the ChatGPT desktop app for macOS only. OpenAI says Windows support is coming soon but hasn&apos;t given a date.
    </p>

    <h3 className="text-xl font-semibold mt-6">Can I use Skydive in Europe or the UK?</h3>
    <p className={P}>
      Pro users in the EEA, UK and Switzerland can&apos;t use it yet; OpenAI says it&apos;s working on it. Business Premium users can use it in every region.
    </p>

    <h3 className="text-xl font-semibold mt-6">Does Skydive record my screen?</h3>
    <p className={P}>
      Skydive streams live video of your desktop to the model while you use it, but OpenAI says the screen video and microphone audio are never stored. It may keep a transcript, a text summary of what was on screen, and an action log if a safety check is triggered.
    </p>

    <h3 className="text-xl font-semibold mt-6">How do I stop Skydive?</h3>
    <p className={P}>
      Click the on-screen stop button, press Escape twice, or press the keyboard shortcut you used to start it. Moving your mouse also takes control back right away.
    </p>

    <h3 className="text-xl font-semibold mt-6">Is there a Skydive API for developers?</h3>
    <p className={P}>
      OpenAI hasn&apos;t announced one. At launch, Skydive is a feature of the ChatGPT desktop app.
    </p>

    <h2 className="text-2xl font-bold mt-8">The Bottom Line</h2>
    <p className={P}>
      Skydive is the clearest sign yet that talking to your computer is becoming a normal way to use it. Voice in, live video of the screen, and actions at roughly human speed is a big step up from the screenshot loop that came before. If you&apos;re on a Mac with ChatGPT Pro, it&apos;s worth trying today.
    </p>
    <p className={P}>
      If you&apos;re not, you don&apos;t have to wait to start talking to your computer. <Link href="/" className={LINK}>Talk To Your Computer</Link> works in any browser on any OS, has a free plan with no credit card required, and takes about 30 seconds to go from nothing to a voice conversation about whatever is on your screen.
    </p>
  </div>
);

export const posts: Post[] = [
  {
    slug: "openai-skydive-chatgpt",
    title: "OpenAI Skydive: What It Is, How to Use It, and Alternatives (2026)",
    metaTitle: "OpenAI Skydive Explained: ChatGPT Computer Control by Voice | Talk To Your Computer",
    description:
      "OpenAI Skydive lets ChatGPT control your Mac by voice in near real time. How it works, who can use it, usage limits, privacy, and alternatives for Windows and free users.",
    date: "2026-12-15",
    readingTime: "8 min read",
    content: post4Content,
  },
  {
    slug: "how-to-talk-to-your-computer-using-ai",
    title: "How to Talk to Your Computer Using AI (2026 Guide)",
    metaTitle: "How to Talk to Your Computer Using AI (2026 Guide) | Talk To Your Computer",
    description:
      "A step-by-step guide to having real AI voice conversations with your computer in 2026 — including how to set up screen sharing so the AI sees your context.",
    date: "2026-03-10",
    readingTime: "7 min read",
    content: post1Content,
  },
  {
    slug: "best-ai-voice-assistant-for-mac",
    title: "Best AI Voice Assistant for Mac in 2026",
    metaTitle: "Best AI Voice Assistant for Mac in 2026 | Talk To Your Computer",
    description:
      "Comparing SuperWhisper, Wispr Flow, Raycast AI, and Talk To Your Computer — which AI voice tool is right for your use case on Mac?",
    date: "2026-03-05",
    readingTime: "8 min read",
    content: post2Content,
  },
  {
    slug: "screen-aware-ai-assistant",
    title: "What Is a Screen-Aware AI Assistant? (And Why It Changes Everything)",
    metaTitle: "What Is a Screen-Aware AI Assistant? | Talk To Your Computer",
    description:
      "Most AI assistants are context-blind. Screen-aware AI can see what's on your screen and participate in your actual work. Here's why that matters.",
    date: "2026-02-28",
    readingTime: "6 min read",
    content: post3Content,
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getAllPostSlugs(): string[] {
  return posts.map((p) => p.slug);
}
