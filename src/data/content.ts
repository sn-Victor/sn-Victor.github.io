// Every fact here comes from Victor's case studies, profile README, or the
// previous site's copy. No new claims.

export const person = {
	name: 'Victor Curran',
	role: 'Software engineer',
	pitch:
		'I usually build things start to finish. I talk to the people who’ll use it, build it, ship it, and stick around to fix it when something breaks.',
	status: 'Looking for a software engineering internship or full-time role',
	school: 'Studying computer science at Appalachian State, graduating December 2027',
	email: 'curranvs@appstate.edu',
	github: 'https://github.com/sn-Victor',
	linkedin: 'https://linkedin.com/in/victor-curran',
};

type Fact = { value: string; label: string };

export type Media =
	| { type: 'video'; video: string; poster: string; runtime: string }
	| { type: 'still'; image: string; alt: string }
	| {
			// Two renders of the same scene, split by a draggable divider.
			type: 'compare';
			left: { src: string; label: string };
			right: { src: string; label: string };
			alt: string;
	  };

export type Project = {
	id: string;
	name: string;
	kind: string;
	status: string;
	// green is reserved for live status; everything else stays gray
	statusTone: 'live' | 'muted';
	line: string;
	facts: Fact[];
	decisions: string[];
	stack: string[];
	media: Media;
	// 16:9 thumbnail for the overview at the top (scripts/make-thumbs.py)
	thumb: string;
	link?: { href: string; label: string };
	// a second link next to it, e.g. a longer video
	extra?: { href: string; label: string };
};

// Independent projects: built on my own, not for an employer.
export const independent: Project[] = [
	{
		id: 'parity',
		name: 'Parity',
		kind: 'Maya and Blender → USD → Unreal',
		status: 'Public on GitHub',
		statusTone: 'muted',
		line: 'Gets scenes from Maya and Blender into Unreal so they look the same in the game as they did in the viewport. Collision, tags and Blueprints come across too, as real Unreal settings.',
		facts: [
			{ value: '1/255', label: 'biggest gap between the GPU shader and the reference' },
			{ value: '39', label: 'checks that run the same in Maya, Blender and Unreal' },
		],
		decisions: [
			'Maya, Blender and Unreal all run shaders generated from one shading library, and CI fails the build if the GPU output drifts from a Python reference renderer.',
			'I compare exports by what Unreal actually receives. One command checks that a Maya export and a Blender export give it the same actors, materials, game data, lighting and camera.',
			'Unit and axis fixes go into the geometry itself rather than a root transform, which is what keeps collision, physics and Blueprint scale right in the engine.',
		],
		stack: ['Python', 'OpenUSD', 'C++ and Slate', 'HLSL and GLSL', 'PySide6', 'Maya', 'Blender', 'Unreal Engine'],
		// The thumbnail is cropped from Parity's own reference render
		// (scripts/render-parity-compare.py, then scripts/make-thumbs.py).
		thumb: '/media/thumbs/parity.webp',
		// A reel made from Parity's own output: the recorded Blender and Unreal
		// sessions, the same shot in each app next to Unreal's game frame, the
		// material comparison, `parity review`, `parity edit` and the Maya panel
		// (built by F:/ParityReel/make_reel.py).
		media: { type: 'video', video: '/media/parity-video.mp4', poster: '/media/parity-poster.jpg', runtime: '0:56' },
		link: { href: 'https://github.com/sn-Victor/parity-pipeline', label: 'Read the write-up' },
		// A 5-minute silent walkthrough of each tool, with on-screen text
		// (built by F:/ParityVideo/make_explainer.py).
		extra: { href: '/media/parity-explained.mp4', label: 'Watch the 5-minute walkthrough' },
	},
	{
		id: 'pressure-crew',
		name: 'Pressure Crew',
		kind: 'Roblox · co-op power washing',
		status: 'In closed testing',
		statusTone: 'muted',
		line: 'A co-op Roblox game where up to four friends take power-washing jobs, get the place spotless, and spend the money on better gear, a van and cosmetics.',
		facts: [
			{ value: '1–4', label: 'players per crew' },
			{ value: '122', label: 'automated tests passing' },
		],
		decisions: [
			'It’s written in Luau with Rojo, so the whole game is in git and gets linted and tested outside Roblox Studio.',
			'Friends queue up together on Solo, Duo, Trio or Squad pads, and the whole crew works toward one shared clean percentage.',
			'There’s something new every week, with a featured job, a Weekly Mega Job and a Crew Season pass.',
		],
		stack: ['Luau', 'Rojo', 'Wally', 'Lune', 'Roblox Open Cloud'],
		thumb: '/media/thumbs/pressure-crew.webp',
		media: {
			type: 'still',
			image: '/media/pressure-crew.jpg',
			alt: 'Pressure Crew screens: spraying a dirty car clean with a pressure washer, and the hub with job gates and a gear shop',
		},
	},
];

// Production work: systems I designed, built and run as a company's sole engineer.
export const production: Project[] = [
	{
		id: 'messenger',
		name: 'Team Messaging Platform',
		kind: 'Web, iOS and Android',
		status: 'In production',
		statusTone: 'live',
		line: 'One shared inbox where a 9-person retail team texts with customers. Texts still go out even when the database connection drops.',
		facts: [
			{ value: '9', label: 'people sharing one inbox' },
			{ value: '3', label: 'apps built on the same types' },
		],
		decisions: [
			'Sending a text doesn’t wait on the database. If the connection drops, the text still goes out and the history is saved once it comes back.',
			'The “needs reply” flag is worked out on the fly instead of stored, so it goes away as soon as anyone answers.',
			'I rebuilt a web app that barely worked into web, iOS and Android versions without breaking anyone’s login.',
		],
		stack: ['Next.js', 'React Native', 'Bun', 'tRPC', 'Twilio', 'SQL Server'],
		thumb: '/media/thumbs/messenger.webp',
		media: { type: 'video', video: '/media/messenger-demo.mp4', poster: '/media/messenger-poster.jpg', runtime: '0:22' },
		link: { href: 'https://github.com/sn-Victor/team-messaging-platform-case-study', label: 'Read the case study' },
	},
	{
		id: 'pipeline',
		name: 'Accounting Automation Pipeline',
		kind: 'Python engine and Mac app',
		status: 'In production',
		statusTone: 'live',
		line: 'Moves vendor bills from the email inbox into QuickBooks Online without anyone having to touch them.',
		facts: [
			{ value: '2', label: 'companies, checked every 5 minutes' },
			{ value: '50', label: 'versioned builds shipped' },
		],
		decisions: [
			'An LLM and a rule-based parser read every bill separately, and nothing posts unless the two match to the cent.',
			'Everything hangs off a strict file-naming convention that the rest of the system relies on.',
			'The bookkeeper gets a Mac menu-bar app, so every terminal command is just a button.',
		],
		stack: ['Python', 'LLM API', 'QuickBooks API', 'SwiftUI', 'GitHub Actions'],
		thumb: '/media/thumbs/pipeline.webp',
		media: { type: 'video', video: '/media/pipeline-demo.mp4', poster: '/media/pipeline-poster.jpg', runtime: '0:22' },
		link: { href: 'https://github.com/sn-Victor/accounting-automation-case-study', label: 'Read the case study' },
	},
	{
		id: 'storefront',
		name: 'Headless Retail and Wholesale Storefront',
		kind: 'React on two Shopify stores',
		status: 'Live',
		statusTone: 'live',
		line: 'One React codebase that runs both of the nursery’s Shopify stores. It replaced a theme that had grown to more than 33,000 lines of CSS.',
		facts: [
			{ value: '1.1 s', label: 'Largest Contentful Paint' },
			{ value: '98 ms', label: 'Interaction to Next Paint' },
		],
		decisions: [
			'When a commercial buyer signs in, the whole site switches over to the wholesale store.',
			'The important pages are prerendered at build time, so search engines get real HTML.',
			'About 200 old URLs redirect to their new pages, so old links still work.',
		],
		stack: ['React', 'TypeScript', 'Shopify', 'AWS Amplify', 'Puppeteer'],
		thumb: '/media/thumbs/storefront.webp',
		media: { type: 'video', video: '/media/website-demo.mp4', poster: '/media/website-poster.jpg', runtime: '0:22' },
		link: { href: 'https://github.com/sn-Victor/headless-storefront-case-study', label: 'Read the case study' },
	},
];

export const experience = [
	{
		role: 'Full-Stack Software Engineer',
		org: 'Settlemyre Nursery',
		when: 'Aug 2025 – Present',
		points: [
			'I’m the only engineer, so I design, build, deploy and support the storefront, the team messaging app and the accounting pipeline.',
			'Connected Shopify to the CounterPoint point-of-sale system so inventory and prices stay in sync.',
		],
	},
	{
		role: 'Co-Founder',
		org: 'Digital Labs 365',
		when: 'Nov 2024 – Present',
		points: [
			'I build websites for local businesses, including payments, booking and analytics.',
		],
	},
];

export const skills = [
	{ group: 'Frontend', items: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'React Native (Expo)'] },
	{ group: 'Backend', items: ['Node.js', 'Bun', 'Python', 'tRPC', 'Hono', 'REST APIs'] },
	{ group: 'Data', items: ['PostgreSQL', 'SQL Server', 'SQLite', 'MySQL'] },
	{ group: 'Cloud and tools', items: ['AWS', 'Docker', 'GitHub Actions', 'Nginx', 'Linux'] },
	{ group: 'Graphics and games', items: ['OpenUSD', 'HLSL and GLSL', 'Maya', 'Blender', 'Unreal Engine', 'Luau (Roblox)'] },
];

export const education = [
	{ school: 'Appalachian State University', degree: 'B.S. Computer Science, Data Science Certificate', when: 'Jan 2025 – Dec 2027', place: 'Boone, NC' },
	{ school: 'Southern New Hampshire University', degree: 'B.S. Computer Science', when: 'Jan 2022 – Dec 2024', place: 'Remote' },
];
