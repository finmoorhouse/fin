---
title: Odds on the unprecedented
permalink: /writing/made-up-numbers/
tags:
 - writing
date: 2026-12-10
shareImage: writing/ai-epistemology/cheat-ace-of-diamonds
---

Recent [stir around AI risk](https://x.com/hilbertspaess/status/2097476196791709843) has occasioned fresh discussion of "p(doom)" — the chance one ascribes to some kind of extinction-level outcome from AI progress. Paul Christiano goes in for the [impressively precise 46%](https://www.lesswrong.com/posts/xWMqsvHapP3nwdSW8/my-views-on-doom), Dario Amodei spreads his bets at [10–25%](https://x.com/liron/status/1710520914444718459), while Lina Khan sits at a [positively cavalier 15%](https://x.com/liron/status/1723458202090774949).

It's no surprise that people differ and disagree over their level of concern around AI risk. But often the disagreement goes meta. In particular, some take issue with various attempts to use numbers to talk about AI risk, often on the grounds that all such numbers must be *made-up* in some essential way. Others argue that various projections about AI (including probabilistic ones) don't deserve serious consideration, on the grounds that they are *unscientific*.

In a word, I think such sceptical views are wrong, and I'll try to give some reasons why. But I do also think they point towards some limits and hazards involved in prognosticating about crazy AI futures.[^pair]

[^pair]: This is the first post in what might become a pair. This one focuses on the use of quantitative probabilities in the context of highly speculative possibilities. 

## The case against made-up numbers

Here's an excerpt from a [recent interview](https://www.nytimes.com/2026/09/23/opinion/ezra-klein-podcast-jensen-huang.html) with Jensen Huang:

>[Klein] **So when Geoffrey Hinton is on TV, saying he thinks a 10 percent chance of societal destruction is not unreasonable?**
>
>[Huang] I would tell Geoff that it’s irresponsible to say all that. All of his predictions have been wrong. Enough predictions. That 10 percent chance is not grounded on science. It’s not grounded on research. Just because it comes from a scientist doesn’t make it scientific. Those predictions are hurtful.

One reading is that Hinton's estimate is *too high*, and a more reasonable person wouldn't think it's so likely. But I think Huang is also saying that, at least in some important sense, we shouldn't be throwing out numbers at all. 

In my experience, people who object in similar ways to p(doom) estimates are motivated by a sense that the use of quantitative probabilities requires or implies a certain amount of scientific rigour, which guesswork around AI risk fails to meet. Moreover, specific numbers project a level of precision and confidence that misrepresents our actual state of knowledge in this context.

### Spock's odd odds

There is often something bizarrely inappropriate about using very precise numbers to describe highly uncertain domains. Take [this exchange](https://web.archive.org/web/20260410035921/https://www.chakoteya.net/StarTrek/27.htm) from Star Trek:

>KIRK: What would you say the odds on our getting out of here? 
>SPOCK: Difficult to be precise, Captain. I should say approximately 7,824.7 to 1. 
>KIRK: Difficult to be precise? 7,824 to 1? 
>SPOCK: 7,824.*7* to 1.

What is wrong with Spock's odds here? For one thing, they were presumably wrong, since they escaped.

For another, it's superficially strange to combine the word "approximately" with such a precise number. Here's one pass at explaining that intuition: the "true" odds of escape are very uncertain, and so Spock's use of extreme precision implies undue confidence. After all, it is generally close to pointless to express measurements of any quantity with many more degrees of precision than noise or error in measurement.

In other words, even if the true odds happened to be close to what Spock guessed them to be, Spock was still not justified in guessing them with such precision. By analogy, if an astrology fan guesses you *absolutely must* be an Aquarius, and they happen to be right, you can still think they were unreasonably confident, and just made a lucky guess.

Similarly, take the claim: "I've run the numbers. p(doom) *is* 12.61%." This feels very fishy for similar reasons. I feel inclined to answer: "how on earth would *you* know?"

On this analogy, we can interpret a p(doom) number as an estimate of the 'objective' chance of doom. Since we don't have anything close to a mature science of AI doom, we should not pretend that we know such numbers.

### Frequentism

One [popular view](https://plato.stanford.edu/entries/probability-interpret/#FreInt) says that a probability is only meaningful if it is derived from a well-established empirical frequency. You might even think that a (valid) probability just *is* an expression of an historically established frequency. Thus, it is fair to say your chance of winning at a slot machine is 20% if, over a large number of spins, 20% of spins win.

But consider a freshly minted regular quarter which has never been flipped: it still seems fair to say its odds of coming up heads are just about even. Most 'frequentist' views thus require that probabilities are established by the right kind of 'reference class'. This means that a probability can be meaningful and justified even if, in a literal sense, it refers to an unprecedented outcome. For example, an insurer can model *your* chances of being involved in a car accident, even if you yourself have never been involved in a car accident, based on statistics from a wider population.[^car]

<img src="https://res.cloudinary.com/finmoorhouse/image/upload/w_440,q_auto:good/f_auto/writing/ai-epistemology/quarter-heads-tails" alt="Heads and tails of a 1944 Washington quarter" width="220" height="103" loading="lazy" style="display: block; margin: 2.5rem auto; background: none;" />

[^car]:Adjusted to your demographic and circumstances and so on.



Still, if you take a frequentist view of p(doom), you might reasonably think there is no established frequency which p(doom) could possibly refer to. After all, it is neither the case that the AI apocalypse has happened, nor that anything like it has ever happened. Thus, you would conclude, p(doom) estimates are unfounded, since there is no reference class they could possibly draw from.

Moreover, even if there were some well-defined and relatively objective probability of AI apocalypse (defined in terms of some kind of frequency), then we are surely ignorant of it.[^rerun-history] So "p(doom) *is* 12.61%" claims a degree of knowledge which nobody has.[^objective-odds]

[^rerun-history]: For example: if we were to run world history forward from today, under thousands of tiny random perturbations, what fraction of futures succumb to AI doom?
[^objective-odds]: In other words: unqualified claims like "p(doom) *is* X%" are dubious, because the most natural reading of such claims is as confident determinations of objective odds. But nobody is justifiably confident about those odds, because there is little to no historical data to inform the relevant reference class, and we don't have anything like a well-established empirical science or well-grounded models of the AI apocalypse.

## Probabilities and pluralism

But there's more to it: many meaningful and justified probabilities do not imply knowledge of the 'true' or 'objective' underlying probability. You can be justified in maintaining numerical probabilities that don't obviously correspond to any true frequencies.

Suppose you're presented with two identical-looking coins. One is fair, and the other lands heads 70% of the time. You choose one at random and flip it. What's the chance it comes up heads? The natural answer is 60%, though neither coin comes up heads 60% of the time.

Here, your 60% number is an *expectation* which incorporates your uncertainty about the true heads-frequency of the coin in your hand.

You can get an expectation from discrete outcomes, or from a continuous distribution.

{% chart "ai-epistemology/credences-and-expectations", "min-h-[300px]" %}Two illustrative ways to average over an unknown chance of winning.{% endchart %}

Insofar as p(doom) estimates are supposed to be about a notion of the 'true' odds of the AI apocalypse, I think they are best understood as expectations in this sense, not as confident claims about the true or objective odds. On this interpretation, p(doom) estimates can acknowledge and incorporate wide uncertainty about the objective chance of the AI apocalypse. In this way, you can reasonably maintain a high p(doom) while being entirely open to the possibility that 'true' underlying risk is actually extraordinarily low.

Of course, in contrived examples like the coin flip case, we can know the full distribution of outcomes. But in addition to not knowing the objective odds of the AI apocalypse, nobody knows the *distribution* of possible odds, even if that distribution has some natural expression in frequentist terms. But we need to know that distribution in order to take an expectation over it.[^higher-order] You can't construct scientifically grounded numbers out of any combination of groundless and made-up numbers — [garbage in, garbage out](https://en.wikipedia.org/wiki/Garbage_in,_garbage_out).[^priors] So perhaps what makes assigning numbers to the chance of something like the AI apocalypse illegitimate is that we have *no* certain ground to stand on.

[^higher-order]: Needless to say, you can't escape upwards into distributions over possible distributions: we don't know any of those, either.

[^priors]: To skip ahead, on (in my view) the most workable approaches to probability, you always need to begin with some starting assumptions — some 'prior' in the jargon, or 'sheer guess'. One notorious rabbit hole is whether a privelaged 'neutral', 'uninformative', or 'universal' prior exists; see Kass and Wasserman's ['The Selection of Prior Distributions by Formal Rules'](https://www.jstor.org/stable/2291752) (1996). Unsettlingly, the answer is no.

Perhaps, but note that most of life is not like an example in a mathematics textbook: it is often useful and appropriate to use probabilities even when those probabilities are not derived from a single clearly defined reference class, nor from a single scientific model. That is, we can use probabilities (usefully and appropriately) without implying knowledge of any particular 'objective' probability, frequency, or distribution.

First I'll argue that the most natural version of this view is at least coherent, then I'll argue it is often a better and more natural interpretation of what's going on with probability talk (about AI and otherwise).

### Subjective probabilities

Broadly frequentist interpretations of probability are unforgiving to p(doom) estimates: it's difficult to ground probabilistic claims about *one-off* events in long-run frequencies. So defenders of p(doom) need to point to a different philosophical interpretation of probability.

Instead, the most natural is to interpret p(doom) numbers as expressions of *subjective* probability, or *credences*. A subjective probability is an indication of how confident someone is in an outcome, given their prior beliefs and the evidence they've seen. Where there is strong scientific evidence, one's credence in an outcome should converge on the 'objective' frequency; but you can have a credence in an outcome even when the scientific evidence is ambiguous or missing.[^interpretations] In short, a subjective probability is an attempt to answer the question: all things considered, how strong is the evidence for this possibility? What degree of belief is appropriate, given the information we have?

[^interpretations]: That is, the subjective interpretation of probabilities doesn't necessarily require different rules for *updating* one's credences based on new empirical evidence, in the same way that the Everett and the Copenhagen 'interpretations' of QM both use the same Born rule. Things are slightly complicated in practice, since "subjective Bayesians" (people who buy into subjective interpretations of probabilities) also tend to favour broadly Bayesian over frequentist *methods* in the empirical sciences. 

To gloss over the difference: when you tell me your degree of belief in some fact, you tell me something about yourself (what that implies for my own beliefs is a [further question](https://en.wikipedia.org/wiki/Aumann%27s_agreement_theorem)). When you tell me about an objective probability, you purport to directly inform me about the world.

In my experience, when people ascribe numbers to speculative possibilities on AI, you're more likely to hear them use numbers in this way.[^numbers]

[^numbers]:That is, you are more likely to hear someone say, "*my* p(doom) is currently 10%", or "I feel like p(doom) is about 10%", rather than the unqualified, "p(doom) *is* 10%".

There are plenty of mundane cases where it is useful or even necessary to form some quantitative view on the likelihoods of outcomes, by compiling many sources of evidence into an all-things-considered judgement. For example:

- A bank deciding who to loan to and on what terms
- An insurance or reinsurance agency pricing an insurance policy for a novel product
- Bookmakers setting odds on sui generis events
- Litigants deciding whether to settle on an unusual case
- A judge deciding whether the evidence they are presented with meets a 'balance of probabilities' or 'preponderance of evidence', by combining expert and witness testimony

I think these cases are best understood as using probability in the more comprehensive evidential sense, rather than any stricter 'objective' senses. So I say that subjective odds are already a mundanely useful part of how we communicate and decide on things. But you might complain that I'm begging the question, so let's go further.

We can ask whether subjective probabilities can ever be meaningful, coherent, and justifiable. 

They can certainly be meaningful. There is clearly a sense in which one's strength of belief in various outcomes, *independently* of 'objective' facts of the matter, can inform our decisions. In fact we can *define* subjective odds in terms of how we act under uncertainty.[^representation-theorems]

[^representation-theorems]: Representation theorems like [Savage's theorem](https://ocw.mit.edu/courses/14-123-microeconomic-theory-iii-spring-2015/553fe330cc8dfeff60be351ca987dd86_MIT14_123S15_Chap5.pdf) set out to establish that if your preferences satisfy certain axioms, then you can be represented as maximising expected utility against subjective probabilities. But there is obviously a difference between being representable *as if* you use probabilities, and *explicitly* representing them. So at most I think the representation theorems show that explicitly represented subjective probabilities don't 'hurt' in the decision theoretic sense.

They can also be conceptually coherent in just the same way that 'objective' or 'frequentist' conceptions of probability can be. Since they are also just numbers, it's just as easy to make sure they fit some basic mathematical requirements to 'count' as representations of probability.[^kolmogorov] And subjective probabilities can (indeed, should) be bound to strict rules for updating on new (objective) evidence — they are not subjective in the sense that 'anything goes', methodologically.[^bayes-rule]

[^kolmogorov]: Most standardly the [Kolmogorov axioms](https://en.wikipedia.org/wiki/Probability_axioms). Writing Ω for the full set of possible outcomes: (i) no event has a negative probability ($P(A) \geq 0$); (ii) something in the full set of possibilities must happen ($P(\Omega) = 1$), and (iii) for any countable collection of mutually exclusive events, the chance of any of them occurring is the sum of their probabilities.

[^bayes-rule]: In particular, belief updates should still follow [Bayes' rule](https://en.wikipedia.org/wiki/Bayes%27_theorem).

Finally, the question is when subjective probabilities can be *justifiable*. That is, is it ever appropriate to actually form and use subjective probabilities? If so, when?

A subjective probability needn't be uninformed or speculative. In cases where there is plenty of rigorous scientific evidence, then it seems entirely appropriate to fit one's own beliefs to the evidence. Indeed *not* doing this seems pathological to me: suppose a very well-calibrated weather forecasting model predicts an 80% chance of rain in your area, and you know of no reason why this would be wrong. Then I think you should believe there is an 80% chance of rain. At the very least, I think it should cause you to *act* as if there is an 80% chance of rain, and I think that's a reasonable sense in which I can attribute subjective probabilities to you.[^belief-and-action]

[^belief-and-action]: Especially since, in the overall context of this essay, I'm interested in our language and beliefs to the extent that they inform *what we do*. I am less interested in arguing about which philosophical account of *belief* is correct, although that's an interesting question.

But there are also cases where it's appropriate to have a subjective probability which diverges from a more 'objective' probability.[^de-re] Suppose it is 80% likely to rain tomorrow because of an unseasonal storm, but it's normally dry this time of year. Before looking at the forecast, I think it's uncontroversially appropriate for you to believe that the chance of rain is less than 80% likely — say around 20%, based on how often it generally tends to rain that time of year. Your original best guess was *wrong* but *appropriate* given the evidence you'd seen, and it would have been ex ante *inappropriate* to believe the ([de re](https://en.wikipedia.org/wiki/De_dicto_and_de_re)) more objectively correct 80%, given what you knew. Or just consider people living in a remote town in 1700, without access to reliable satellite-based next-day weather forecasting. Was it just inappropriate for them to form any beliefs about the chance of rain? No. So it is sometimes justifiable to form subjective probabilities before learning more objective probabilities.

[^de-re]:At least in a *[de re](https://en.wikipedia.org/wiki/De_dicto_and_de_re)* sense.

In the weather example above, I described forming a belief about a prior probability based on a broader reference class, and then revising your prior based on new evidence.[^narrowing] But the prior itself was based on a well-established empirical reference class (i.e. how often it rains this time of year). So you might think it is appropriate to form subjective beliefs as long as there is any well-established empirical reference class, but not appropriate otherwise. After all, a belief formed based on some clearly relevant empirical reference class might end up being *inaccurate*, but it is not ultimately *made up*.

[^narrowing]:Often this is described in terms of effectively 'narrowing' the reference class.

Here, it is really important to appreciate that most important predictive questions about uncertain outcomes are not like predicting the weather, or the chance a slot machine wins. Consider forecasting. Will South Sudan hold a national presidential election [by the end of 2026](https://www.metaculus.com/questions/45806/will-south-sudan-hold-a-national-presidential-election-before-january-1-2027/)? Will AGI arrive [by 2030](https://www.metaculus.com/questions/5121/date-of-artificial-general-intelligence/)? Will someone born before 2001 [live to 150](https://www.metaculus.com/questions/353/someone-born-before-2001-lives-to-150/)? Plenty of people — some hobbyists, some domain experts, some generalist 'super forecasters' — spend time thinking carefully about what numerical probabilities to assign to *all* kinds of measurable outcomes.

Just descriptively, what do the most successful forecasters do? By their own account, they start by considering the most relevant reference classes and base rates — choices which themselves require discernment and judgement. Then they consider particular evidence about the present question, and how they should update that initial guess. They do not describe artificially limiting what kind of evidence counts — it can be rigorously generated statistical evidence like polling data, or it can be rumours on social media, or surprising analogies to further-flung cases. *Arguments* and *theory*, too, can count as evidence: for example based on novel applications of economics concepts. Throughout, it is necessary to apply what you might call 'common sense', or thinking for oneself, in a way which is not easily codified in terms of a particular algorithm. In this sense, although there is a well-established [empirical science of forecasting](https://www.jstor.org/stable/j.ctt1pk86s8), the business of being a good forecaster is not entirely scientific, at least not in the narrow sense.[^theory]

[^theory]: Indeed, consider how scientific theories are *themselves* formed. No amount of empirical data ever determines how to extrapolate observed trends. Rather, scientists appeal to other things when constructing models, for example some notion of simplicity or elegance, to mechanistic plausibility, and to analogy with other domains.

Nonetheless, forecasting appears to be a real skill: there is a meaningful sense in which some people are generally more accurate and better calibrated, across a very wide range of questions, at forming beliefs about the likelihood of future events. If you take the view that numerical probabilities are meaningless unless they are derived from some rigorous scientific process, or based entirely and straightforwardly on some well-established empirical reference class, then I think you have some explaining to do. What are successful forecasters doing all day? What is it that they are good at? My answer is that they are good at collecting the best evidence in an ecumenical way, drawing from a range of high-level principles, and using good judgement and sound reasoning in an expansive sense, to form beliefs.

Here's one reply: yes, we are often forced to draw on more tenuously relevant reference classes. But we must still be able to draw a clear line between forecasts which are fundamentally made up, and those which are empirically grounded.

Clearly some forecasts can be informed by far more relevant empirical evidence than others. But I don't see a line, so much as a big heterogeneous variety of questions, from "will the GOP control the Senate [after the midterms](https://manifold.markets/AndrewG/will-republicans-win-the-senate-in-738388924521)", to "will humans go extinct [by 2100?](https://www.metaculus.com/questions/578/human-extinction-by-2100/)". If we are being entirely strict, then *every* predictive question concerns an event that, in all of its specifics, has not ever happened before. Midterm elections have happened before, but not under these precise circumstances, so even on relatively parochial questions, we still have to use our judgement to consider how to weigh between different reference classes and which arguments to take most seriously when considering how to diverge from those base rates. So good forecasting almost always involves considering how to diverge (if even slightly) from the reference class.

It is tempting to say that there is a reference class for the former kind of question, but not the latter. But there is always *some* reference class you can begin with, when considering any well-defined outcome. When considering whether humans will go extinct by 2100, we can consider all the centuries in which humans have been around and have not gone extinct, or the rate at which other species go extinct, or the distribution of the severity of various catastrophes like conflicts or pandemics, and so on. Then you could try to improve on your naive prior by looking to our scientific knowledge of natural extinction-potential events, and trends in technologies which could cause human extinction, and the more involved technical arguments about how and why those technologies are likely or unlikely to cause extinction, and so on.

Of course, the initial reference classes are going to be extraordinarily sketchy, in the sense that further investigation into trends and arguments seems quite likely to provide [big updates](https://www.lesswrong.com/posts/JD7fwtRQ27yc8NoqS/strong-evidence-is-common), and choices about weighing between evidence and arguments will depend significantly on one's own discernment. But nobody is denying that the result of such a forecasting exercise is *uncertain*! Rather, the objection I am addressing here is that such forecasts are fundamentally groundless or useless in a way that is essentially different from the business of, for example, predicting near-term technological or political trends. My point is that there are differences of degree, but not of kind.[^quine]

[^quine]: The philosophically inclined might be reminded of Quine's [‘Two Dogmas of Empiricism’](https://philpapers.org/rec/QUITDO-3), a famous discussion of the supposed distinction between ‘factual’ (synthetic) and ‘analytic’ claims.

### All models are wrong

I also think the point runs the other way. That is, not only can we appeal to sources of evidence which fall short of rigorous and empirically grounded models, but we should actively avoid fully deferring to any particular model.

In August 2007, Goldman Sachs’s chief financial officer [observed](https://www.bankofengland.co.uk/-/media/boe/files/speech/2009/why-banks-failed-the-stress-test.pdf) they were seeing market moves which, on their models, were "25-standard deviation" events, "several days in a row". Presumably they had an in-house financial model that combined some reasonable theoretical assumptions back-tested against empirical data — the quant meltdown that followed was so vanishingly unlikely that it was unlikely to happen over the entire lifetime of the universe.

If you were an analyst at Goldman, and someone asked you about the chance of a meltdown, what would you have said? I think you could have reasonably said: "Look, our best models say it's vanishingly unlikely. I have a reasonable amount of trust in those models. But it wouldn't be shocking if the model is missing something here. Certainly it would be *far* more shocking if the model were right, and a meltdown happens anyway."[^model-error] 

[^model-error]: In general, to the extent your favoured model assigns vanishingly low odds to an outcome that doesn't seem entirely implausible from a more common-sense perspective, then your 'all things considered' credence in the outcome should be increasingly driven by the chance that your model is simply wrong. This point is expanded in ['Probing the Improbable: Methodological Challenges for Risks with Low Probabilities and High Stakes'](https://arxiv.org/abs/0810.5515). In their words: "If the probability estimate given by an argument is dwarfed by the chance that the argument itself is flawed, then the estimate is suspect."

Thus, it's often reckless to place total confidence in your favoured model, and instead you should be at least partly 'model uncertain'. This point cuts both ways: of course it cuts against the fully certain fanatic; the all-out believer in outlandish claims. But it also cuts against *full* certainty that those outlandish expectations are wrong, on the grounds that one's favoured worldview says so.

Incidentally, one purported alternative to the Bayesian approach is to embrace so-called "[Knightian uncertainty](https://en.wikipedia.org/wiki/Knightian_uncertainty)". Here is economist Frank Knight:

>Uncertainty must be taken in a sense radically distinct from the familiar notion of Risk, from which it has never been properly separated.... The essential fact is that 'risk' means in some cases a quantity susceptible of measurement, while at other times it is something distinctly not of this character; and there are far-reaching and crucial differences in the bearings of the phenomena depending on which of the two is really present and operating.... It will appear that a measurable uncertainty, or 'risk' proper, as we shall use the term, is so far different from an unmeasurable one that it is not in effect an uncertainty at all

I think there is something very appealing about the Knightian approach — it conveys a sense of wise modesty in the face of unknown unknowns. But it's unsatisfying as a guide to action. We still have to decide things, and the decision rules that Knightians tend to come up with are either basically vacuous, or otherwise totally unworkable if implemented literally (for example, Knightians seem to be fond of 'maximin' approaches, which are basically paralysing).



### Subjective odds help us communicate

So, I think subjective odds are often meaningful, coherent, and justifiable. As a final point in favour, please consider that they are also enormously useful for understanding and assessing one another's views.

Natural language is notoriously imprecise and this is sometimes costly. In 1951, US intelligence judged that a Soviet-led attack on Yugoslavia that year "should be considered a serious possibility". A senior State Department official asked one of the authors of the report, Sherman Kent, what odds he had in mind. Kent recalls:[^kent]

> I told him that my personal estimate was on the dark side, namely that the odds were around 65 to 35 in favor of an attack. He was somewhat jolted by this; he and his colleagues had read "serious possibility" to mean odds very considerably lower. Understandably troubled by this want of communication, I began asking my own colleagues on the Board of National Estimates what odds they had had in mind when they agreed to that wording. It was another jolt to find that each Board member had had somewhat different odds in mind and the low man was thinking of about 20 to 80, the high of 80 to 20. The rest ranged in between.
>
> Of my colleagues on the Board at least one — maybe more — shared my concern. My most obvious co-worrier was Max Foster. He and I were shaken perhaps more by the realization that Board members who had worked over the estimate had failed to communicate with each other than by the Board's failure to communicate with its audience.

[^kent]: Sherman Kent, "[Words of Estimative Probability](https://www.cia.gov/resources/csi/static/Words-of-Estimative-Probability.pdf)", *Studies in Intelligence* 8, no. 4 (1964). The estimate in question was NIE 29-51, "Probability of an Invasion of Yugoslavia in 1951".

Numbers help because they are precise and don't introduce needless ambiguity by throwing away what small amount of precision we can hold onto.

A second reason is that numerical odds let us hold one another to account. Here is Toby Ord in *The Precipice* —

> A further reason some people avoid giving numbers is that they don't want to be pinned down, preferring the cloak of vagueness that comes with natural language. But I'd love to be pinned down, to lay my cards on the table and let others see if improvements can be made. It is only through such clarity and openness to being refuted that we make intellectual progress.

### As applied to AI

Consider how this all applies to p(doom). We have a choice of broad reference classes and base rates to inform a naive prior — for example, trends in AI, trends in the destructiveness of technology in general, the distribution of harms from technologies, perhaps even broader analogies to the fates of species in competition. Approaching the question for the first time, I think it would be entirely reasonable to begin with a very sceptical prior.[^naive-prior] Again, here I am defending the *notion* of p(doom), not the view that it should be especially high.

[^naive-prior]: In practice most people have already been exposed to indirect evidence about p(doom), even just the expressed views of various people connected to AI development. So we mostly have to talk in the hypothetical about one's totally naive prior or inside view.

It seems to me that the most compelling 'evidence' (in the ecumenical sense) for the AI apocalypse is a set of arguments and extrapolations based on AI specifically. There is no shortage of arguments here.[^ai-risk-arguments] Virtually all appeal to various background trends in AI progress. Some appeal to phenomena (like specification gaming) which can be demonstrated at small scales, but haven't yet been scaled up. Others make arguments which may or may not be compelling, but which self-consciously imply we might not see unambiguous examples of important phenomena in time, such as ['scheming'](https://arxiv.org/abs/2311.08379).

[^ai-risk-arguments]: For example:

    - [‘Is Power-Seeking AI an Existential Risk?’](https://arxiv.org/abs/2206.13353) (Carlsmith) 2021
    - [‘Scheming AIs: Will AIs fake alignment during training in order to get power?’](https://arxiv.org/abs/2311.08379) (Carlsmith) 2023
    - [‘Alignment Faking in Large Language Models’](https://arxiv.org/abs/2412.14093) (Greenblatt et al.) 2024
    - [‘The Alignment Problem from a Deep Learning Perspective’](https://proceedings.iclr.cc/paper_files/paper/2024/hash/1e58b1bf9f218fcd19e4539e982752a5-Abstract-Conference.html) (Ngo, Chan & Mindermann) 2024
    - [‘Artificial Intelligence: Arguments for Catastrophic Risk’](https://doi.org/10.1111/phc3.12964) (Bales, D’Alessandro & Kirk-Giannini) 2024
    - [‘Optimal Policies Tend to Seek Power’](https://proceedings.neurips.cc/paper/2021/hash/c26820b8a4c1b3c2aa868d6d57e14a79-Abstract.html) (Turner et al.) 2021
    - [‘Reward Tampering Problems and Solutions in Reinforcement Learning’](https://doi.org/10.1007/s11229-021-03141-4) (Everitt et al.) 2021
    - [‘Advanced Artificial Agents Intervene in the Provision of Reward’](https://doi.org/10.1002/aaai.12064) (Cohen, Hutter & Osborne) 2022
    - [‘The Off-Switch Game’](https://www.ijcai.org/proceedings/2017/32) (Hadfield-Menell et al.) 2017
    - [‘An Overview of Catastrophic AI Risks’](https://arxiv.org/abs/2306.12001) (Hendrycks, Mazeika & Woodside) 2023
    - [‘Sleeper Agents: Training Deceptive LLMs that Persist Through Safety Training’](https://arxiv.org/abs/2401.05566) (Hubinger et al.) 2024
    - [‘Frontier Models are Capable of In-context Scheming’](https://arxiv.org/abs/2412.04984) (Meinke et al.) 2024

Moreover, there is an increasing amount of real-world examples, such as the recent [OpenAI Hugging Face incident](https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/). Those incidents are arguably quite relevant to questions about more severe forms of AI risk, such that the issue is not that we have *no* germane empirical evidence, but rather how to sensibly interpret it (in combination with our best efforts to extrapolate and theorise about future AI).

Again, there is *certainly* something especially far-fetched about the idea of an AI apocalypse. It would be *especially* different from past events, and if it were to happen, then predicting it *would have* required an unusual skill for "heroic extrapolation" from present evidence. But I don't think there is anything *qualitatively* disqualifying about AI risk as a domain for trying to make sensible, uncertain predictions.

The issue can't be that it's inappropriate to ever predict technological progress. For example, in the past few decades, it seems totally meaningful and useful to have tried to predict trends in compute costs by appealing to broad trends like Moore's law, while perhaps also considering more detailed engineering and physics-based reasons why it might break down.

Nor is the issue that it is inappropriate to predict *qualitatively new* technologies. It is certainly *hard* — it's easy to find embarrassing bloopers. But it's often possible to do in a way which isn't entirely 'made up'.

The atom bomb gives examples of both. In September 1933, Ernest Rutherford was maybe the highest-regarded nuclear physicist alive. He went on the record saying that anyone looking for a source of power in splitting the atom was "talking moonshine". Leo Szilard, another physicist, later read the report in The Times. By his own account, while crossing the road on Russell Square, he conceived of the nuclear chain reaction.

But once the basic insight was there, nuclear physicists recognised the possibility of the atom bomb long before it was built. There was essentially no analogue in nature of the fission bomb to appeal to. Indeed the atom bomb was built because its progenitors *saw that* it was possible in advance.[^letter]

[^letter]: Szilard drafted a remarkable [letter](https://commons.wikimedia.org/wiki/File:Einstein_Szilard_p1.jpg) to President Roosevelt about his discovery, which Einstein also signed. It warned that "it is conceivable — though much less certain — that extremely powerful bombs of a new type may thus be constructed".{% img "writing/ai-epistemology/einstein-szilard-letter", "First page of the Einstein–Szilard letter to Roosevelt, 2 August 1939" %}

Nor is the issue predicting qualitatively new dynamics from new technologies — the progenitors of the atom bomb anticipated its political consequences reasonably well. Nor is the issue predicting qualitatively new technologies without the help of detailed scientific models — nuclear physics was not sufficient for predicting how difficult it would be to *engineer* the atom bomb.

Nor do I see a fundamental issue that arguments for AI doom are tenuous, overly conceptual, or "galaxy brained", although many of them are. In this case, people can and do take seriously the spotty track record of similarly tenuous arguments. Many people find various conceptual arguments relating to AI risk quite persuasive, but don't take them fully seriously, and discount their p(doom) accordingly, for this very reason.

## Uncertainty, redux

So far I've tried to argue that it's appropriate, epistemically speaking, to form quantitative beliefs about outlandish outcomes like AI catastrophe. This is because we should interpret p(doom) talk in terms of *subjective* probabilities, which are meaningful, coherent, and often justifiable; contra claims that probability talk is only acceptable when it's sufficiently scientific.

In this last section I want to work through a couple extra reasons why we might avoid throwing around certain claims about AI risk, especially quantitative estimates like p(doom).

### Fear-mongering

I sometimes hear that claims about AI catastrophe are *fear-mongering*, and thus somehow inappropriate.

One possible interpretation is that we should not even privately discuss and form (quantitative) beliefs about outcomes like AI catastrophe, perhaps on the grounds that such beliefs have the *potential* to be fear-mongering, or perhaps because it's psychologically unhealthy to contemplate such outcomes. This strikes me as quite obviously wrong — we get to enjoy safety and security today because some people were willing to contemplate worst-case outcomes.

Another possibility is that we may privately form quantitative beliefs about AI catastrophe, but we shouldn't publicly discuss them, because they are fear-mongering.

But presumably intentions matter. We probably shouldn't publicly discuss various kinds of catastrophic events in ways that are directly intended and/or designed to provoke emotional fear, because provoking fear or panic is cruel and almost always unproductive. Moreover, when discussing topics that clearly have some potential to provoke fear, we probably should take some care to avoid doing so unnecessarily, even when we don't intend to cause it.

Beyond this point, I'm more sceptical. You could say that it's wrong to discuss e.g. AI catastrophe if doing so has the effect of provoking fear, *even* as an unintended side-effect, and *even* if you took some care not to cause unnecessary fear. This seems like a bad rule. Applied generally, it would seem to recommend against a very wide range of speech, including many kinds of speech we consider important and even essential. For example, in the wake of a disease outbreak, most of us would prefer that the news reports on the outbreak, even while uncertainty abounds, and even if the news scares us.

When I hear people object to claims of AI risk on the grounds that it is fear-mongering, the people they are objecting to (people like Jacob Coxon or Nate Soares) seem decently measured and sober in the way they communicate, and they basically never seem especially emotional, pleading, or panicked.

I'm reminded of climate change here, because sentiments are so different. Some point out that it may not only be appropriate, but perhaps increasingly important, to communicate in ways that are not entirely sober, careful, and analytical; on the grounds that we should be in "emergency" mode with respect to climate change, and rational argument is clearly not working fast enough. This is at least a *coherent* view, and I agree that there may be times where it *is* acceptable to honestly convey a sense of urgency or emotion, even if doing so has the effect of unsettling some people. But I will just note that these positions are in tension: it's hard to think of a *principle-based* reason why emotional or uncomfortable modes of communication are appropriate in the domain of climate change but not in the domain of AI risk.

Of course you could totally think both those things for *instrumental* reasons; if you believed that climate change is more urgent, real, or important than AI risk. But then the concern about fear-mongering cannot work as a *substitute* for independently establishing that the risk from AI is low.

### Ambiguous resolution criteria

Unlike "the Democrats taking the Senate in the midterms" or "US 10-year yields close above 5% before the end of 2027", outcomes like "doom" are not inherently well-defined, to say the least. You could thus criticise attempts to put numbers on such speculative outcomes as essentially meaningless or pseudo-scientific.

I don't think this point is necessarily so devastating, because someone using such numbers can cooperate in clarifying what they mean by "doom" or any similarly nebulous outcome. For example, they can tell you how likely somewhat narrower but less ambiguous outcomes are, like human extinction. Many commentators are [perfectly happy to do this](https://x.com/finmoorhouse/status/2122077802040344820) and I appreciate them for it.

Again, I don't see a difference in kind here, so much as an (often very large) difference in degree. What if FRED reports yields above 5% before the end of 2027, but only as a result of a clerical error? To read the full resolution criteria of any serious empirical forecasting question is to apprehend the result of endless and increasingly arcane what-ifs and what-abouts.

Still, there really is an unusual amount of ambiguity swirling around predictions of speculative big-picture outcomes from AI, and it can be corrosive and counter-productive. One example is the difference between "existential catastrophe" and extinction. [The former is a term of art](https://x.com/finmoorhouse/status/2105693336510071276) which includes but is not limited to unambiguous outcomes like full human extinction. This is for good reason: the idea is to group together outcomes that would be comparably bad in terms of their long-run implications, like permanent totalitarianism, or cases where humanity doesn't literally go extinct, but "loses control" or becomes "disempowered".

### Disagreement and deferral

I started this post with the worry that quantitative talk about AI risk, especially p(doom), is somehow misleading. I then tried to argue that it needn't be misleading: if you interpret talk of p(doom) as dubiously implying certain kinds of scientific knowledge, then you may be interpreting it incorrectly. But this doesn't undermine the fact that some people *will* be misled by p(doom) claims, even if people throwing around those claims don't intend to mislead.

One response is to try to discharge misleading impressions, as many do try to do. For example here is Toby Ord again:

> When presented in a scientific context, numerical estimates can strike people as having an unwarranted appearance of precision or objectivity. Don't take these numbers to be completely objective. Even with a risk as well characterized as asteroid impacts, the scientific evidence only takes us part of the way: we have good evidence regarding the chance of impact, but not on the chance a given impact will destroy our future. And don't take the estimates to be precise. Their purpose is to show the right order of magnitude, rather than a more precise probability.
>
> The numbers represent my overall degrees of belief that each of the catastrophes will befall us this century. This means they aren't simply an encapsulation of the information and argumentation in the chapters on the risks. Instead, they rely on an accumulation of knowledge and judgment on each risk that goes beyond what can be distilled into a few pages. They are not in any way a final word, but are a concise summary of all I know about the risk landscape.

This seems clear enough. But note the point about how such estimates should not be taken to be precise. Having defended quantitative subjective probabilities, there is still clearly *something* to this, but it's surprisingly tricky to pin down.

One version of the point that subjective probabilities are often intended as imprecise is that we are *uncertain* about what our subjective probability is — what odds we *should* give, in some sense. At risk of relitigating the entire justification for subjective probabilities, this must be a distinct point from being uncertain about the actual estimated quantity. One tempting way to spell it out is to look for some other quantitative way to express our second-order uncertainty over our subjective probability, like a confidence interval or distribution. But this doesn't seem to help, since any well-defined distribution straightforwardly implies a point probability.[^credence-mean]

Relatedly, though, we can point to the gap between philosophical models of 'rational' actors, and flesh and blood humans. The fact that we can impose constraints of rationality on ourselves does not imply that talk of precise and consistent credences actually corresponds to anything in our psychology. No matter how strong our microscopes, we will not discover precise credences. It's often even fair to say that our beliefs are constituted by what we say we believe, or how we act, prior to and independent from any latent beliefs in our brains. Which is to say, there is no precise fact of the matter about what your p(doom) is, at least before you decide what it is. On this picture, you could accuse someone throwing around very precise subjective credences of being performative or pathological.[^vague-credences]

[^vague-credences]: Note I'm *not* suggesting a picture on which we have only vague access to our actual subjective credences, since it turns out to be [amazingly difficult](https://plato.stanford.edu/entries/vagueness/) to find a plausible theory of vagueness. Another related point could be that we may or may not have precise 'latent' credences, but we only have unreliable access to them because of cognitive limitations, for example because we often forget or fail to digest and incorporate relevant beliefs.
[^credence-mean]: This is the same point as the slot machine example. Suppose you're uncertain what probability $p$ to give to some event $E$, so construct a distribution $f(p)$ to represent your uncertainty. Assuming you would assign $E$ probability $p$ if you learned that $p$ was 'correct', then you already know your all-things-considered probability — it's just the mean of your distribution.
    $$
    \Pr(E) = \int_0^1 p \, f(p) \, \mathrm{d}p = \mathbb{E}[p].
    $$
    The same point stands even if you adopt distributions over distributions, and so on.

It's also useful to express how much we expect our own best guesses to *change* with new information; sometimes called 'credal resilience'.[^credal-resilience] This may partly explain our intuitions about which quantities we're allowed to express subjective credences about: when we expect further information (prior to actually learning the outcome) to be very valuable, in terms of making a big expected difference to our credences, in a way that reflects the sense that our original credences are unusually 'made up'. So one explanation of our sense that some expressed probabilities are unnecessarily precise is the sense that they [imply](https://plato.stanford.edu/entries/implicature/) an undue level of credal resilience. Thus, if you tell me your p(doom) is 12.5%, but you know you wouldn't be surprised if it halved or doubled in a couple months, you may not be saying something philosophically objectionable, but I might object to your level of precision on the grounds that it's distracting or misleading in practice.

In turn, precise credences might also have the effect of (falsely) implying asymmetric access to information. This is pertinent in the context of AI where some people who are very concerned about AI risk also do in fact have privileged access to information, for instance if they work at an AI company. When my friends ask me about public statements from people like Dario Amodei or Jacob Coxon, they often say things like, "what do you think they *saw*?". Obviously people working at AI companies are party to various kinds of privileged information, but I'm often sceptical that it's especially important. For what it's worth, I currently work at an AI company (Google DeepMind), and the limited privileged information I am party to feels roughly irrelevant for my assessment of big-picture questions about AI.

[^credal-resilience]: For more, see Egan & Elga, [‘I Can’t Believe I’m Stupid’](https://onlinelibrary.wiley.com/doi/10.1111/j.1520-8583.2005.00054.x) (2005)

Perhaps a greater worry is that access to confidential information corrodes one's own ability to think. In late 1968, Henry Kissinger was set to receive a level of clearance above top-secret. Daniel Ellsberg was then an analyst at RAND corp, and an advisor to Kissinger. Ellsberg warned him:[^ellsberg]

>In the meantime it will have become very hard for you to learn from anybody who doesn't have these clearances. Because you'll be thinking as you listen to them: 'What would this man be telling me if he knew what I know? Would he be giving me the same advice, or would it totally change his predictions and recommendations?' And that mental exercise is so torturous that after a while you give it up and just stop listening. […]
>
>You will deal with a person who doesn't have those clearances only from the point of view of what you want him to believe and what impression you want him to go away with, since you'll have to lie carefully to him about what you know. In effect, you will have to manipulate him. You'll give up trying to assess what he has to say. The danger is, you'll become something like a moron.

[^ellsberg]: From [*Secrets: A Memoir of Vietnam and the Pentagon Papers*](https://www.penguinrandomhouse.com/books/288995/secrets-by-daniel-ellsberg/).

---

I wrote this because sceptics of various outcomes from AI like to turn up their nose at the use of numerical probabilities. But, used responsibly, it's totally fine (as in, philosophically consistent) to throw around numbers. It's also often useful, as a way to track who is overconfident, who is prescient, and who is a bullshit artist. I don't think I'm sticking my neck out here — notably I'm *not* saying that AI 'doomers' actually do have the evidence or arguments on their side, or anyone else for that matter. I just worry sceptics substitute scoffing at the use of numbers for engaging with the evidence and arguments (however shaky or poor) which they are supposed to represent.

As for my p(doom) — gosh, who knows. Maybe 10%?

