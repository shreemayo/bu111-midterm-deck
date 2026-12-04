# Short answers written to match the final's written section.
# set: "past" = asked on an earlier BU111 final or SI final review; "final" = written in the final's style.
# parts: (label, question, marks, [model points])
EXTRA=[
# ---------------- from older finals and SI reviews ----------------
dict(id="po1",set="past",title="Older final: government and the other PEST factors",topics="Political & Ownership",
 scenario="From an older BU111 final shared by students. Explain how government influences the other three PEST factors.",
 parts=[("a","Explain how government influences the economic, social and technological factors, with an example of each.",4,[
   "Economic: taxation (income, sales, property) and trade agreements change costs, prices and customer spending; tariffs raise the cost of imports and inputs",
   "Social: immigration policy changes the size and makeup of the population and the labour supply; laws and campaigns shift habits and values (smoking bans, health rules)",
   "Technological: research subsidies encourage innovation, IP laws (patents) protect it, and new privacy and AI laws shape how technology can be used",
   "Links each influence to a business impact (demand, costs, competition or barriers to entry) and to the government roles: service provider, business support, laws/regulations, taxation"])]),
dict(id="po2",set="past",title="Older final: disruptive vs sustaining innovation",topics="Technology",
 scenario="From an older BU111 final shared by students. Explain the differences between disruptive and sustaining innovations.",
 parts=[("a","Explain the differences: what each offers, who it serves, and who usually wins.",3,[
   "Sustaining: improves existing products in expected ways, with enhancements in functionality for mainstream, high-margin customers; incumbents usually win",
   "Disruptive: a different package of performance attributes the mainstream doesn't value at first; starts in a lower-performance (low-end) or new segment, 'good enough' and often cheaper",
   "Disruptive improves rapidly, then moves up-market into the mainstream; new entrants usually win, which is why it threatens large firms"])]),
dict(id="po3",set="past",title="Older final: technology and two KSFs",topics="Technology, KSFs & KPIs",
 scenario="From an older BU111 final shared by students. Pick two key success factors and describe how technology can create both opportunities and threats in a firm's ability to achieve each one.",
 parts=[("a","For each of two KSFs, describe one opportunity and one threat technology creates.",4,[
   "Meeting customer needs: opportunity = personalization, customization, e-commerce/omnichannel convenience, customer data; threat = privacy and security worries, information overload, disconnected customers",
   "Gaining employee commitment: opportunity = flexible and remote work, better tools, VR/AI training; threat = disconnected employees, fear of automation, constant re-learning",
   "Other valid KSFs: achieving financial performance (lower costs through automation vs heavy investment and fast imitation); distinctive competitive advantage (first mover, barriers to entry vs imitation, since information is costly to develop but cheap to copy); building quality (automation, fewer defects); encouraging innovation (new tools)",
   "Names a KPI that would show each effect (NPS, churn, turnover, cost per unit, defect rate)"])]),
dict(id="po4",set="past",title="Older final: the four pillars",topics="Investments",
 scenario="From an older BU111 final shared by students. What are the four pillars of the Canadian financial system, and why would a business use each one?",
 parts=[("a","Name each pillar, what it provides, and which businesses use it.",4,[
   "Banks (chartered banks): deposits and loans; used by individuals and small businesses for smaller loans",
   "Alternate banks (trust companies, credit unions): deposits and loans like banks; a source of loans for small and medium businesses",
   "Specialized lending and saving intermediaries (insurance companies, pension funds, venture capital, finance companies): private equity and larger loans for medium businesses and large private corporations",
   "Investment dealers: underwrite and sell stocks and bonds to the public; used by large public corporations and governments to raise large amounts of debt or equity",
   "The size of the entity decides the pillar: bigger firms need bigger amounts and can use both debt and equity"])]),
dict(id="si1",set="past",title="SI final review: Airbnb vs the hotels",topics="Technology, Diamond-E",
 scenario="From a BU111 SI final review worksheet. Airbnb started with people renting out air mattresses and grew into a global accommodation platform.",
 parts=[("a","Explain why Airbnb is a disruptive innovation.",2,[
   "Started with low-end travellers who wouldn't pay for hotels, offering a cheaper, 'good enough' option the mainstream didn't value",
   "Improved rapidly (whole homes, reviews, more listings) and moved up-market into hotels' mainstream customers"]),
  ("b","Give one reason the hotels failed to respond.",2,[
   "Focus on satisfying mainstream, high-margin customers: they ignored a low-margin segment their best customers didn't want",
   "Or: processes weed out ideas that don't serve current customers; the early market was small and uncertain; structure slows response time"]),
  ("c","Explain one thing the hotels could have done to avoid this.",2,[
   "Monitor outside the industry, partner with young firms, set up an independent venture unit, or design by the job (a local-feeling or budget place to stay)",
   "Explains how the action would have caught or countered the threat early"])]),
dict(id="si2",set="past",title="SI final review: technology and employee commitment",topics="Technology, KSFs & KPIs",
 scenario="From a BU111 SI final review worksheet. Identify and explain one way technology can be an opportunity to build employee commitment and one way it can threaten it.",
 parts=[("a","Explain the opportunity.",2,[
   "Remote and flexible work, collaboration tools, VR/AI training and better tools for development",
   "Explains why it raises commitment (fits what digital-native cohorts value) and the KPI that would show it (turnover, productivity)"]),
  ("b","Explain the threat.",2,[
   "Disconnected employees (less face-to-face connection), fear of automation replacing jobs, information overload and constant re-learning",
   "Explains the effect: lower morale and loyalty, higher turnover"])]),
dict(id="si3",set="past",title="SI final review: fewer workers coming in than leaving",topics="Social & Demographics, KSFs & KPIs",
 scenario="From a BU111 SI final review worksheet. In Canada's labour force there are fewer incoming workers than outgoing ones.",
 parts=[("a","Is this an opportunity or a threat? Explain why it's happening.",2,[
   "The large Boomer cohort is retiring while smaller cohorts enter: potential labour shortages, fewer workers supporting pensions",
   "A threat for employers (especially of entry-level workers) who must compete for staff; an opportunity for automation and staffing firms and for workers' bargaining power"]),
  ("b","Explain the implications for a firm's key success factors.",2,[
   "Gaining employee commitment becomes harder and more important: attract, retain and motivate with the job design younger cohorts value (flexibility, feedback, meaningful work); KPI: turnover",
   "Achieving financial performance comes under pressure from higher wages and hiring costs; responses include automation and hiring immigrants"])]),

# ---------------- written in the final's style: Technology ----------------
dict(id="ft1",set="final",title="Lock-in and switching costs",topics="Technology, Five Forces",
 scenario="Answer in general terms, with an example.",
 parts=[("a","Define lock-in and identify what causes it.",2,[
   "Lock-in is the extent to which a customer is 'committed' to a product or service; larger lock-in means greater resistance to switch",
   "Causes: habit or system, learning, investment (games bought for a console, a razor base), switching costs"]),
  ("b","Explain how lock-in affects two of Porter's five forces.",2,[
   "Lowers buyer power: locked-in customers can't easily switch, so the firm can hold its prices",
   "Raises barriers to entry (a new entrant must overcome customers' switching costs) and weakens the threat of substitutes"]),
  ("c","Explain two ways a new rival can overcome a leader's lock-in.",2,[
   "Lower switching costs: compatibility with existing complements, adapters, free migration, trade-ins",
   "Offer a leap in performance big enough to justify the switching costs"])]),
dict(id="ft2",set="final",title="Network effects and standards wars",topics="Technology",
 scenario="Answer in general terms, with examples.",
 parts=[("a","Explain network effects and give one technology and one non-technology example.",2,[
   "Value increases as the user base grows: each user benefits from the other users",
   "Technology: WhatsApp, social media, Uber; non-technology: a credit card network, a party or dating event"]),
  ("b","Explain how network effects connect to the installed base and the vicious/virtuous cycle.",2,[
   "Both are self-reinforcing loops where more users create more value, which attracts more users",
   "The cycle adds complementary goods producers: a bigger installed base attracts more complements; it's a barrier to entry because an entrant starts with zero users"]),
  ("c","Markets with strong network effects tip to one standard. Identify and explain two tactics for winning a standards war.",2,[
   "Build alliances so partners adopt your standard; exploit first-mover advantages to grow the installed base fast (cheap devices, free products)",
   "Manage consumer expectations (convince buyers you'll win); subsidize complements; make the product compatible with existing complements"])]),
dict(id="ft3",set="final",title="The four types of innovation",topics="Technology",
 scenario="Answer in general terms, with examples.",
 parts=[("a","Identify the two challenges used to classify innovations.",1,[
   "The structural challenge (reorganizing how the product's parts fit together) and the knowledge/capabilities challenge (needing new know-how)"]),
  ("b","Describe each type of innovation with an example.",4,[
   "Incremental/sustaining: small improvements to the existing design and knowledge (image stabilization added to digital cameras)",
   "Modular: a core component's technology changes while the overall design stays (digital camera vs film camera)",
   "Architectural: existing components linked in a new way (desktop computers vs IBM mainframes)",
   "Radical/disruptive: new knowledge and a new structure (calculator vs slide rule)"]),
  ("c","Explain which types favour newcomers and which favour incumbents.",2,[
   "Incumbents usually win incremental innovations (they already have the knowledge and the structure); newcomers have the advantage in radical/disruptive ones",
   "Architectural: incumbents struggle because their organization is built around the old structure, and structure changes more slowly than knowledge, which can be hired or bought; modular: newcomers win unless the incumbent learns fast"])]),
dict(id="ft4",set="final",title="Why successful firms fail",topics="Technology, Diamond-E",
 scenario="Large, successful firms sometimes fail when a disruptive innovation appears.",
 parts=[("a","Explain why this happens.",4,[
   "Organization structure and capabilities slow response time and influence choices",
   "Organizational processes weed out ideas that don't address current customer needs",
   "Focus on satisfying mainstream customers: they ignore new technologies their best customers don't want and move to higher-margin opportunities",
   "They avoid small, uncertain, unfamiliar markets: niches are small, financially unattractive and lower-margin, and managers fear criticism if they fail"]),
  ("b","Describe two things a large firm can do to avoid failure.",2,[
   "Monitor outside of the industry; partner with young firms",
   "Establish (independent) venture units; design by the job the customer hires the product to do"])]),
dict(id="ft5",set="final",title="How a small firm beats a large one",topics="Technology, Diamond-E",
 scenario="A small new firm wants to compete against a large established firm.",
 parts=[("a","Explain how the small firm can enter and succeed.",3,[
   "Enter with a product or market large firms don't care about: outside their mainstream, margins or market too small, not what they're good at",
   "Often with a disruptive, 'good enough' product for low-end or new-market customers, sometimes with a low-margin, high-volume business model",
   "Once strong, move up-market into the mainstream"]),
  ("b","Using the Diamond-E, explain why the large firm is slow to respond.",3,[
   "Management preferences: managers prefer high-margin mainstream customers and avoid risky small markets",
   "Organization: structure, processes and culture are built for the current business, which weeds out the idea and slows change",
   "Resources: investments and skills are tied to the old technology and the biggest customers; strategy is aligned to sustaining innovation, so it's misaligned when the environment shifts"])]),
dict(id="ft6",set="final",title="Technology and industry profitability",topics="Technology, Five Forces",
 scenario="Answer in general terms, with examples.",
 parts=[("a","Explain how technology can reduce profitability in an industry, using two of Porter's five forces.",4,[
   "Potential entrants: cloud, e-commerce and cheap tools lower barriers to entry, so more firms enter",
   "Buyers: price comparison and easy switching online raise buyer power and push prices down",
   "Substitutes: technology creates new substitutes (streaming vs cable, Uber vs taxi); rivalry: imitation is fast and cheap, so advantages erode and price competition grows; suppliers: dependence on a dominant platform or standard owner (app stores)",
   "Each force is tied to lower prices, higher costs or lower volume, and so lower profitability"]),
  ("b","Explain how a firm can use technology to push back on one of those forces.",2,[
   "Buyers: lock-in, switching costs, personalization that builds loyalty; entrants: patents, network effects, installed base, high R&D; rivalry: differentiation or lower costs through efficiency",
   "Matches the tactic to the force it weakens and explains the effect on profitability"])]),
dict(id="ft7",set="final",title="Disruptive and radical are different ideas",topics="Technology",
 scenario="A classmate says every disruptive innovation is a radical innovation.",
 parts=[("a","Explain why the classmate is wrong.",2,[
   "Disruptive describes the effect on the market: it disrupts the price/performance frontier (a leap in performance at a given price, or a much lower price that serves the low end first, then the mainstream)",
   "Radical describes the challenge to existing firms (new knowledge and new structure); a disruptive innovation can be radical, incremental, modular or architectural"]),
  ("b","Give one example of a radical disruptive innovation and one incremental disruptive innovation.",2,[
   "Radical disruptive: the air conditioner compared with the ceiling fan (fan makers needed new knowledge and new production structures)",
   "Incremental disruptive: the image stabilizer, which began on NASA space cameras and moved into digital cameras as it got smaller and cheaper"])]),

# ---------------- Ansoff ----------------
dict(id="fa1",set="final",title="The four growth modes",topics="Ansoff Matrix",
 scenario="Answer in general terms, with examples.",
 parts=[("a","Identify the two criteria that distinguish the four Ansoff modes.",1,[
   "Product (existing vs new) and market (existing vs new)"]),
  ("b","Describe each mode with an example and rank them by risk.",4,[
   "Market penetration: more of the existing product to the existing market (greater share or purchase frequency); lowest risk; Samsung runs a sale on its TVs",
   "Market development: the existing product to new segments or geographic markets; medium risk; Samsung starts selling phones in India",
   "Product development: new products for existing customers; medium risk (the Pearson reading rates it riskier than market development); Samsung's foldable phones",
   "Diversification: new products and new markets; highest risk; Samsung insurance or shipbuilding"]),
  ("c","Explain why risk rises each time a firm moves to a new quadrant.",1,[
   "Each new quadrant requires new knowledge, new activities, new resources and new positioning"])]),
dict(id="fa2",set="final",title="Market penetration",topics="Ansoff Matrix",
 scenario="A firm plans to grow by selling more of its existing product to its existing customers.",
 parts=[("a","Explain two benefits of this strategy.",2,[
   "Captures value from excess capacity and economies of scale; economies in sales and marketing as share grows (lower cost per sale)",
   "Builds on what the firm already has: customer and product knowledge, distribution channels, brand reputation; lowest risk"]),
  ("b","Explain two challenges.",2,[
   "New customers usually come from direct competitors, who notice and react (price wars), especially in a saturated or declining market",
   "Declining returns: with a large share, each extra customer is harder to win; price cuts can hurt brand image"]),
  ("c","Identify two tactics, and the question to ask before cutting prices.",2,[
   "Tactics: cut prices, more advertising or awareness, loyalty schemes, bundling, more distribution channels, volume incentives, new uses, buy a competitor",
   "Return question: if I decrease price, will volume make up for it?"])]),
dict(id="fa3",set="final",title="Expansion and brand image",topics="Ansoff Matrix, Diamond-E",
 scenario="Answer in general terms, with examples.",
 parts=[("a","Under what conditions might a firm worry about an expansion's effect on its brand image? Why would the damage occur?",3,[
   "Market penetration price cuts: a lower price can cheapen the brand (some brands forbid selling below a set price)",
   "Market development into a segment that clashes with what the brand stands for creates brand confusion",
   "Product development or diversification into unrelated products, or a product that fails, can damage brand equity in the core business"]),
  ("b","Explain what the firm can do about it.",2,[
   "Use a different brand name (Old Navy vs Gap): almost like launching a new product, while drawing on existing experience and distribution",
   "Brand image is a resource in the Diamond-E: weigh whether the execution costs (and brand risk) outweigh the revenues"])]),
dict(id="fa4",set="final",title="Ansoff and going international",topics="Ansoff Matrix, Globalization & Entry",
 scenario="A Canadian firm plans to sell its current product in another country.",
 parts=[("a","Identify the Ansoff mode and explain why.",2,[
   "Market development",
   "The same (existing) product is sold to a new geographic market"]),
  ("b","Explain why this is riskier than the same mode inside Canada.",2,[
   "Unfamiliar PEST abroad: trade barriers, regulations, culture and language (liability of foreignness)",
   "Needs new market knowledge, networks and distribution; the firm is the new entrant facing local rivals and entry barriers"]),
  ("c","When would the move become diversification?",1,[
   "When the firm launches a new or adapted product in the foreign market (new product and new market), the riskiest mode"])]),
dict(id="fa5",set="final",title="Diversification",topics="Ansoff Matrix",
 scenario="Answer in general terms, with examples.",
 parts=[("a","Describe the types of diversification with an example of each.",3,[
   "Concentric/horizontal (related): Samsung digital car cockpits, a streaming service",
   "Vertical: becoming your own supplier or customer (Samsung making OLED displays in-house)",
   "Conglomerate (unrelated): Samsung insurance, shipbuilding"]),
  ("b","Why is it the riskiest mode, why would a firm still choose it, and how can it lower the risk?",3,[
   "Two new things at once: new knowledge, resources and positioning, new customers and new product expertise, often a new industry with its own barriers and rivals",
   "Why: reduce risk by diversifying the business portfolio, use capabilities in higher-growth areas, create internal efficiencies (become your own supplier)",
   "Lower the risk: acquire a firm that already has the capabilities, joint ventures and alliances, keep it related"])]),

# ---------------- Globalization and entry ----------------
dict(id="fg1",set="final",title="Globalization and the decision to go",topics="Globalization & Entry, Diamond-E",
 scenario="Answer in general terms.",
 parts=[("a","Define globalization.",1,[
   "The world becoming a single interdependent system"]),
  ("b","Explain the three forces driving globalization.",3,[
   "Cost and market benefits: cheaper inputs or production, bigger markets, economies of scale",
   "Technology: makes it easier, faster and cheaper to communicate, ship and sell abroad",
   "Competitive pressure: rivals go global, so firms follow to stay competitive"]),
  ("c","Identify the four components of the decision to go international and the model that answers each.",2,[
   "Can we? Diamond-E internal (resources, organization); Should we? Diamond-E external (environment, demand)",
   "Where? PEST and Porter's; How? entry strategy"])]),
dict(id="fg2",set="final",title="Choosing where to expand",topics="Globalization & Entry",
 scenario="A firm is comparing countries for its first international expansion.",
 parts=[("a","Identify four factors used to choose a foreign market and describe the ideal feature of each.",4,[
   "Population: large, with a large market segment; average spending: high spending on this type of product",
   "Customer reachability: no lock-in or dominant brand, physically reachable; competition: little, fragmented, no dominant player",
   "Liability of foreignness: small cultural distance, existing networks",
   "Distance: close (lower shipping and travel costs); administrative barriers: little bureaucracy, few trade barriers and regulations"]),
  ("b","Explain why a large liability of foreignness raises the risk.",2,[
   "Bigger cultural and business differences mean the firm must learn to design the product, reach and win the customer and build distribution",
   "More unknowns raise costs and the chance of mistakes, so small firms often enter low psychic-distance markets first"])]),
dict(id="fg3",set="final",title="Indirect export vs foreign subsidiary",topics="Globalization & Entry",
 scenario="Answer in general terms.",
 parts=[("a","List the six foreign entry strategies from lowest to highest control and investment.",2,[
   "Indirect export, sales agent or distributor, licensing/franchising, alliance/joint venture, sales office, foreign subsidiary",
   "Control, investment and risk rise together"]),
  ("b","Compare indirect export with a foreign subsidiary on control, risk and the capabilities needed.",4,[
   "Indirect export: sell to a third-party export merchant at home; no control over destination, pricing, promotion or foreign distribution, and no customer contact",
   "Indirect export: no additional cost and no risk from foreign political volatility; no capabilities needed, so it suits a firm with no export knowledge",
   "Foreign subsidiary: manufacture and sell abroad; the highest control of IP and marketing, and it overcomes trade barriers",
   "Foreign subsidiary: highest cost and risk (facility, set-up, sometimes government permission); needs sales volume that justifies it, market understanding and access, distribution capabilities"])]),
dict(id="fg4",set="final",title="Choosing an entry strategy with the Diamond-E",topics="Globalization & Entry, Diamond-E",
 scenario="A firm has decided to enter a foreign market and must choose how.",
 parts=[("a","Using the Diamond-E, explain four criteria the firm should assess.",4,[
   "Management preferences: risk tolerance (enter carefully to test and learn, or assertively to capture the market)",
   "Organization: foreign trade experience; market knowledge and network; management capability and structure to run a foreign operation",
   "Resources: expected sales volume and excess capacity at home; intellectual property that's valuable abroad and can be protected",
   "Resources: financial and HR resources to pay for a more expensive strategy"]),
  ("b","Explain how the answers point to a low-control or a high-control strategy.",2,[
   "Weak answers (low risk tolerance, little knowledge, low volume, little money) point to indirect export, an agent or licensing",
   "Strong answers (high volume, valuable IP to protect, money, high risk tolerance, high trade barriers) point to a sales office or a foreign subsidiary"])]),
dict(id="fg5",set="final",title="Sales agent vs sales office",topics="Globalization & Entry",
 scenario="Answer in general terms.",
 parts=[("a","Compare a sales agent or distributor with a sales office on marketing control, risk and the capabilities needed.",4,[
   "Agent/distributor: sells through their local network while you manufacture and ship; limited marketing control, and they share attention with other organizations",
   "Agent/distributor: low investment and risk, suits limited market understanding; needs enough production to satisfy the agent and some exporting knowledge",
   "Sales office: your own office abroad, so you keep marketing control",
   "Sales office: needs investment to set up, understanding of the foreign market and the ability to pay for and supervise the office; both still face trade barriers because you manufacture at home"]),
  ("b","When would a firm move from an agent to a sales office?",2,[
   "Volume has grown enough to justify an office (but not a foreign facility), it wants marketing control, and it has excess capacity at home",
   "It has gained market knowledge and resources but doesn't want the risk of a subsidiary yet"])]),

# ---------------- Political and ownership ----------------
dict(id="fp1",set="final",title="Government's roles and the Five Forces",topics="Political & Ownership, Five Forces",
 scenario="Answer in general terms, with examples.",
 parts=[("a","Describe the four roles of government in business.",2,[
   "Service provider (Canada Post, public schools); business support (subsidies, trade agreements)",
   "Laws/regulations (competition, consumer protection, pollution, IP rights); taxation (income, sales, property)"]),
  ("b","For two of these roles, explain how the role affects one of Porter's five forces and industry profitability.",4,[
   "Laws/regulations → potential entrants: licences, regulations and IP rights raise barriers (CRTC limits on telecom carriers); letting in more carriers lowers them, raising rivalry and lowering profitability",
   "Taxation → buyers: a sales tax raises prices and reduces spending",
   "Business support → substitutes or suppliers: subsidies for an alternative (EV rebates) strengthen substitutes; tariffs raise input costs; a trade deal that adds skilled labour lowers labour supplier power",
   "Service provider → rivalry: a government-run service adds a competitor",
   "States the direction of the effect on profitability"])]),
dict(id="fp2",set="final",title="How business influences government",topics="Political & Ownership",
 scenario="Answer in general terms, with examples.",
 parts=[("a","Describe the three ways business influences government, with an example of each.",3,[
   "Lobbying: hired to represent a company's or group's interests (the Lobbying Act requires registration); trade associations let small businesses lobby as an industry group",
   "Collaboration/input: government consults industry before acting (the CRTC consults industry members on data pricing)",
   "Advertising: corporations influence voters, who then pressure government"]),
  ("b","Why is the political factor the one most open to business influence?",1,[
   "Governments respond to these channels; you can't lobby demographics or the exchange rate"])]),
dict(id="fp3",set="final",title="Sole proprietorship vs corporation",topics="Political & Ownership",
 scenario="Answer in general terms.",
 parts=[("a","Compare a sole proprietorship and a private corporation on liability, taxation, formation and control.",4,[
   "Liability: the sole proprietor has unlimited liability (owner and business are one entity, so personal assets are at risk); a corporation is a separate entity with liability limited to the investment",
   "Taxation: a sole proprietorship is taxed as personal income (business losses lower personal tax); a corporation is taxed separately at lower rates, but dividends are double taxed",
   "Formation and regulation: a sole proprietorship is simple and inexpensive with few regulations; a private corporation is slightly more complex but still straightforward",
   "Control: complete for the sole proprietor; shared with other shareholders (1 to 49) in a private corporation"]),
  ("b","Explain one advantage and one disadvantage of a general partnership.",2,[
   "Advantage: more resources and complementary skills; easy and inexpensive to form",
   "Disadvantage: unlimited, joint and several liability (one partner may be liable for all); shared control and possible disagreements"])]),
dict(id="fp4",set="final",title="Going public",topics="Political & Ownership, Investments",
 scenario="A growing private corporation is considering an IPO.",
 parts=[("a","Explain two advantages and two disadvantages of becoming a public corporation.",4,[
   "Advantage: raises large amounts of equity capital to grow, so it can afford the resources and capabilities it needs",
   "Advantage: limited liability, continuity, easier future financing",
   "Disadvantage: expensive and complicated to form; many regulations and costly public disclosure",
   "Disadvantage: less control (a Board of Directors, many shareholders share the profits); slightly higher tax than a private corporation"]),
  ("b","Which pillar of the financial system would help it go public, and how?",1,[
   "Investment dealers underwrite and sell the new shares to the public"])]),
dict(id="fp5",set="final",title="Social enterprise vs for-profit",topics="Political & Ownership",
 scenario="Answer in general terms, with an example.",
 parts=[("a","Describe the characteristics of a social enterprise.",3,[
   "Generates social value while operating with the financial discipline, determination and innovation of private-sector business",
   "Addresses market failures: an inefficient allocation of resources where markets don't meet all societal needs (education, health, environment, food insecurity, poverty)",
   "Social value is the primary objective, but financial sustainability is imperative because donor and government funding is unreliable (Grameen Bank, SOS)"]),
  ("b","Compare it with a traditional for-profit enterprise on two criteria.",3,[
   "Value priority: the for-profit puts economic value (profit, firm value) first, with social benefit as a by-product or CSR; the social enterprise puts social value first",
   "Stakeholders: the for-profit serves paying customers and shareholders; the social enterprise has dual stakeholders (those served and those supporting), and one or both pay",
   "Form: proprietorship, partnership or corporation for the for-profit; not-for-profit, for-profit or a hybrid for the social enterprise"])]),

# ---------------- Social and demographics ----------------
dict(id="fd1",set="final",title="Why demographics matter",topics="Social & Demographics",
 scenario="Answer in general terms, with an example.",
 parts=[("a","Explain why understanding demographics is important to business.",3,[
   "Demographics is a powerful predictor of behaviour and trends (it can explain two-thirds of everything); age data gives certainty and simplicity",
   "It predicts supply and demand: what will be bought, and how much, as each cohort ages",
   "It informs environmental analysis and human resource decisions (labour supply; how to attract, retain and motivate)"]),
  ("b","Explain how cohort size and participation rate together determine demand.",2,[
   "Demand = cohort size × activity participation rate × amount each",
   "Example: a large aging Boomer cohort with high participation in health services creates big demand; a shrinking cohort lowers demand even if participation stays the same"])]),
dict(id="fd2",set="final",title="Millennials vs Gen Z at work",topics="Social & Demographics, KSFs & KPIs",
 scenario="An employer is hiring both Millennials and Gen Z.",
 parts=[("a","Explain how factors shape a cohort's characteristics, using one cohort.",2,[
   "Factors in the formative years: economics, technology, world events, parenting shape values, lifestyle, habits and mindset",
   "Applies it: Gen Z had 'bulldozer' parents, so they want clear roadmaps and frequent feedback; or they saw the 2008 crash and the pandemic, so they're pragmatic about financial stability"]),
  ("b","Compare Millennials and Gen Z as employees, and explain what the employer must do to attract and retain each.",4,[
   "Millennials: digitally savvy, want meaningful, flexible work and work-life balance, value teamwork and collaboration, will change jobs, want the 'perfect career'",
   "Gen Z: digital natives who want flexible work, feedback and recognition, career advancement, competitive wages and benefits, civic-minded employers; expect several careers",
   "Implications: job design with flexibility and purpose for both; more structure, frequent check-ins and visible advancement for Gen Z; collaborative, meaningful work for Millennials",
   "Ties it to the KSF gaining employee commitment and a KPI such as turnover"])]),
dict(id="fd3",set="final",title="Canadian population trends",topics="Social & Demographics",
 scenario="Answer in general terms, with examples.",
 parts=[("a","Describe two Canadian population trends.",2,[
   "Aging Boomers and fewer youth: more elder care, vulnerable seniors, the sandwich generation; fewer incoming than outgoing workers (labour shortages)",
   "Or: rising immigration (younger, more urban); one-person households outnumbering one-family households; urban concentration and the donut effect"]),
  ("b","For each trend, name a business that sees it as a threat and one that sees it as an opportunity, and explain why.",4,[
   "Aging: opportunity for home care, retirement residences, pharmacies; threat for youth-focused brands and employers of entry-level workers",
   "Immigration: opportunity for multilingual service, ethnic foods, settlement services; threat to firms whose offerings don't fit new customers",
   "One-person households: opportunity for single-portion meals, small condos, convenience; threat to bulk and family-size sellers",
   "Each pair explains why (demand or labour supply changes)"])]),

# ---------------- Estimation ----------------
dict(id="fe1",set="final",title="Individual, household or proxy",topics="Estimation",
 scenario="Answer in general terms, with examples.",
 parts=[("a","When would you use households rather than individuals in an estimate? Give two products for individuals, households and proxies.",3,[
   "Households when one unit is shared by everyone in the home; individuals when each person buys or uses their own",
   "Individual: phones, t-shirts, eyeglasses, diapers; household: fridge, stove, garden hose, Netflix account",
   "Proxy or population: stores, gas pumps, fire stations, windmills (estimated from people served per unit, or a correlated stand-in)"]),
  ("b","When would replacement frequency be a refinement you should consider? Give an example.",2,[
   "When the product is bought again periodically: divide the owners by the years an item lasts to get annual sales",
   "Phones replaced every 2 years (÷ 2), lightbulbs that last 2 years; a kitchen table is close to a one-time purchase"])]),
dict(id="fe2",set="final",title="Estimating the impact of a proposal",topics="Estimation",
 scenario="A coffee chain is considering a loyalty program.",
 parts=[("a","Identify the variables you would estimate to determine the impact of the proposal.",3,[
   "Customers: how many in the target market, what share joins, how many existing customers you keep (less churn) and how many new ones you win",
   "Purchase behaviour: how often members buy and how much they spend each time; discounts given away and sales cannibalized",
   "Costs: one-time set-up (app, launch marketing) and ongoing costs (rewards, staff); the result is the change in profit or the payback period"]),
  ("b","Explain how you would refine and defend your assumptions.",2,[
   "Segment the population into groups that behave differently (age, income, heavy vs light users)",
   "Sensitize the major assumptions by about ±15% and sense check against something known (a comparable chain or city)"])]),
dict(id="fe3",set="final",title="Too many stores? Sizing the market",topics="Estimation",
 scenario="Answer in general terms.",
 parts=[("a","How would you determine whether an area has too many stores of a particular type?",2,[
   "Compare residents per store in the area with the usual ratio for that type of store (or a comparable city)",
   "Too many locations for the population means the market is saturated; too few suggests unmet demand, an opportunity; check revenue per store against costs"]),
  ("b","Define TAM, SAM and SOM.",3,[
   "TAM (total addressable market): 100% of the global market for your current product",
   "SAM (serviceable available market): the part you can reach and compete for with your current offering, given your geographic reach in the next few years",
   "SOM (serviceable obtainable market): the portion of your target market you can actually win; usually stated as annual sales"])]),

# ---------------- Investments (concepts) ----------------
dict(id="fi1",set="final",title="Bonds vs common stocks",topics="Investments",
 scenario="Answer in general terms.",
 parts=[("a","Compare bonds and common stocks on return, term, priority and voting rights.",4,[
   "Return: a bond pays a fixed, required coupon (often semi-annually) plus any capital gain; a stock's return is variable (capital gain and discretionary dividends)",
   "Term: a bond has a fixed term and repays the face value at maturity; a stock has no fixed term",
   "Priority: bondholders are creditors paid before stockholders in bankruptcy; common shareholders have the residual claim and are paid last (after preferred)",
   "Voting: common stockholders vote; bondholders don't"]),
  ("b","Explain why a company's common stock is riskier for an investor than its bonds.",2,[
   "Dividends and price aren't guaranteed, and the price is more volatile",
   "The residual claim means shareholders are paid last in liquidation and often get nothing, so investors expect a higher yield (bigger risk premium)"])]),
dict(id="fi2",set="final",title="What moves stock and bond prices",topics="Investments",
 scenario="Answer in general terms.",
 parts=[("a","Explain three factors that affect a common stock's price.",3,[
   "The company's expected earnings and dividends (its choices, strategy, likelihood of success) and company-specific risk (a younger or more indebted firm is riskier)",
   "Industry risk and economic or market conditions (bull or bear market)",
   "Interest rates: when rates rise, safer bonds and deposits pay more, so investors demand a higher yield from stocks and pay less for them"]),
  ("b","Explain why existing bond prices fall when the interest rate in the economy rises.",2,[
   "The expected yield for bonds of equal risk rises, but the coupon, face value and maturity can't change",
   "The only thing that can change is the price: it drops, and the bigger capital gain lifts the yield to the new expected yield"])]),
dict(id="fi3",set="final",title="Margin buying",topics="Investments",
 scenario="Answer in general terms.",
 parts=[("a","Explain how buying on margin creates leverage and when it makes sense.",2,[
   "You invest part of the transaction (the margin requirement) and the broker lends the rest, so the investment is bigger than your own money",
   "It makes sense when you expect the price to rise (a bull market); it magnifies gains and losses, and yield is measured on your own money only"]),
  ("b","Describe the rules of a margin account.",2,[
   "Qualify for a margin account and sign a hypothecation agreement (pledging the securities as collateral for the loan)",
   "Pay interest on the loan; % equity = (CMV − loan) ÷ CMV must always be at least the margin requirement"]),
  ("c","Explain a margin call and what you can lose.",2,[
   "If the price falls and % equity drops below the requirement, the broker asks for cash to reduce the loan: margin call = loan − (1 − margin %) × new CMV",
   "Losses are magnified (more shares, plus interest and commissions on both trades); if you can't pay, the broker sells your shares"])]),
dict(id="fi4",set="final",title="Mortgages and leases",topics="Investments, TVM",
 scenario="Answer in general terms.",
 parts=[("a","Describe a Canadian mortgage.",3,[
   "Secured debt: the property is the collateral, and the lender can foreclose",
   "Amortization (maximum 25 years) is the time to pay off the loan; the term (up to 5 years) is the length of the agreement, after which you renew on the balance owing",
   "Payments (monthly, biweekly, semi-monthly or weekly) form an ordinary annuity whose PV equals the loan; interest is compounded semi-annually"]),
  ("b","Describe a lease and how its payment is found.",3,[
   "A hybrid of borrowing and renting: you pay to use the asset for the term, then return it or buy it at the residual value",
   "The down payment and residual are single amounts; payments are usually an annuity due; sales tax is spread over the payments",
   "Price − down payment − PV of the residual = PV of the annuity due of payments"])]),
dict(id="fi5",set="final",title="Debt vs equity financing",topics="Investments",
 scenario="Answer from the company's point of view.",
 parts=[("a","Compare debt and equity financing.",4,[
   "Debt: the owners retain control; must be repaid; interest must be paid (and is tax deductible); legally binding",
   "Equity: no interest or repayment required; dividends are discretionary",
   "Equity dilutes ownership and control and shares the profits; dividends aren't tax deductible",
   "Debt adds required payments, so it raises the risk of bankruptcy"]),
  ("b","Why wouldn't a company finance everything with debt?",2,[
   "Every dollar of debt adds a required payment, raising the risk of missing payments (bankruptcy)",
   "Lenders then see more risk and charge more, so borrowing costs rise"])]),
]
