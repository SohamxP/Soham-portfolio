import { engineSnapshot } from '../data';

export default {
  draft: false,
  title: 'What I Learned Building an LLM Inference Engine from Scratch',
  category: 'Engineering',
  slug: 'building-an-llm-inference-engine',
  date: '2026-12-15',
  updatedAt: '2026-12-29',
  project: 'llm-inference-engine',
  summary: "How long would you expect to wait if you were fifth in line and three of the four people ahead of you were already done?",
  sections: [
    {
      paragraphs: [
        "In one of the benchmarks I ran while building my LLM inference engine, I sent it eight requests at the same time. Of the eight, I think the fifth one is worth talking about.",
        "My engine could handle four requests at a time. So, you'd assume that once any one of the first four was done, the fifth one would take its place. Interestingly enough, three of them could finish and the fifth one would still be waiting.",
        "I recently finished building and deploying the engine, and I thought I'd write a little about what goes on between the time you enter a prompt and the time you see a response. I used DistilGPT2, a pretrained language model, with Hugging Face Transformers and PyTorch. What I built from scratch was the part that decides how to generate the text, which requests to process together and what to do with them as they finish.",
      ],
    },
    {
      title: 'The future of artificial intelligence is',
      paragraphs: [
        "That's one of the prompts I used to test the engine. In fact, some of the longer prompts in my benchmarks are essentially the same six tokens repeated over and over again. So the 192-token prompt you'll read about in a bit is just that sentence repeated 32 times.",
        "For someone unfamiliar with how a language model generates text, a token can be a word, part of a word or even a punctuation mark. Say the model completes the above sentence with the word ‘uncertain’. To figure out what comes next, it now has to take into account the entire sentence, including ‘uncertain’. This goes on for every subsequent token it generates.",
        "So, if I were to generate 32 tokens for a prompt that was already 192 tokens long, why would I want to do the same calculations for those 192 tokens 32 times?",
        "The way this model works, adding ‘uncertain’ at the end doesn't change what the word ‘future’ could see earlier in the sentence. I can save some of the calculations for those earlier tokens, specifically the keys and values used by the model's attention mechanism, and reuse them. This is essentially what a KV cache does.",
        "I ran that particular example ten times each with and without caching on my M4. The median time to generate the 32 tokens went down from about 713 milliseconds to 159 milliseconds. The model still had to generate every single one of those tokens, one after the other.",
      ],
    },
    {
      title: 'The fifth request',
      paragraphs: [
        "Coming back to the eight requests, I'd set the output limits for the first four to 64, 4, 8 and 12 tokens respectively. The fifth one needed all of four tokens.",
        "For the sake of simplicity, assume each of them generates as many tokens as it's allowed to. By the time the first request has generated 12 tokens, the other three are done. There are four more requests waiting, three places available and, somehow, all four still have to wait another 52 steps.",
        "Why? Because I'd grouped them into batches of four and the second batch could only start once the entire first batch was done.",
        "Processing four requests together actually worked quite well. In a separate test on my M4, I could generate about 603 tokens a second across the four requests as opposed to 201 when I ran them one after the other. I doubt the person who sent in the fifth request would've been particularly impressed by that statistic.",
        "With continuous batching, as soon as the second request finishes, the fifth can take its place. The slightly tricky part is that the first, third and fourth requests are still midway through generating their responses. I have to keep their respective KV caches intact while making room for the new one.",
        "Across six runs of each approach, the median time for an individual request to finish went down from 371 to 134 milliseconds. What I find more interesting is that the median time to finish all eight only went down from 441 to 388 milliseconds. Had I timed the entire thing and divided it by eight, I'd have missed most of what changed for someone actually using the engine.",
        "Of course, I deliberately picked requests of varying lengths for this test. Had all four finished together, there wouldn't have been an empty spot for the fifth one to take advantage of.",
      ],
    },
    {
      title: 'How much of a prompt is worth saving?',
      paragraphs: [
        "Going back to my rather repetitive prompts, if two of them were identical up until the very last token, could I reuse the calculations from the first one for the second as well?",
        "I tried this locally with 768 tokens in common and one different token at the end. With the common portion already cached, the median time for the scheduler to get the first token went down from 42.51 to 6.94 milliseconds.",
        "That one entry, however, took up 27 MiB. I'd set aside 64 MiB for the entire prefix cache. So, after all of two entries that size, I'd have to get rid of the least recently used one to accommodate a third. It's fairly easy to get a cache hit when you're the one writing both prompts. Whether two people using the website would happen to start their prompts the same way is another question altogether.",
      ],
    },
    {
      title: 'Using the website',
      paragraphs: [
        "If you open [Inference Lab](https://inference.sohampanchal.dev/) and try the same six-word prompt, you're unlikely to see the numbers I mentioned earlier. For starters, the website runs on Google Cloud Run on a CPU. My local benchmarks ran on the GPU on my Mac. I've also disabled prefix sharing on the website so that one person's prompt doesn't stay cached for someone else. Each request still has its own KV cache.",
        `The [cache timings](${engineSnapshot}/benchmarks/cache-m4-mps.json) measure generation alone. The [batching experiments](${engineSnapshot}/README.md#reproduce-measurements) also leave out the network. If you time the website, you’ll include the trip to the server and back, and possibly a wait for the server to start.`,
        "I also checked that the optimizations gave me the same tokens as the reference runs when I always picked the most likely next token. For the prefix test, I only compared the first token. These tests tell me how the engine behaved with those particular prompts. They tell me very little about how long you'd wait if the server had to start up or a lot of people happened to open the website together.",
        "What if you’re halfway through reading your response and the next person sends in a really long prompt? Processing it all at once can hold up your next token.",
        `I’ve since tried [splitting up that work](${engineSnapshot}/benchmarks/scheduling-m4-mps.json). I gave the scheduler 32 input tokens to spend per turn. In a different burst of eight prompts on my M4, the first short one had a prediction ready in about 29 milliseconds instead of 53. Finishing the whole burst took 480 milliseconds instead of 187. I’d want to measure gaps between tokens on an active stream before deciding which budget to use.`,
      ],
    },
  ],
};
