// Every fact here comes from Victor's case studies, profile README, or the
// previous site's copy. No new claims.

export const person = {
	name: 'Victor Curran',
	role: 'Software engineer',
	pitch:
		'I like owning the whole thing: working out what people need, designing it, shipping it, and keeping it running.',
	status: 'Open to software engineering internships and new roles',
	school: 'Computer Science at Appalachian State, graduating Dec 2027',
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
	// A video for the full-screen player when the frame shows something else.
	film?: { video: string; poster: string; runtime: string };
	// 16:9 thumbnail for the overview at the top (scripts/make-thumbs.py)
	thumb: string;
	link?: { href: string; label: string };
};

// Independent projects: built on my own, not for an employer.
export const independent: Project[] = [
	{
		id: 'parity',
		name: 'Parity',
		kind: 'Maya and Blender → USD → Unreal',
		status: 'Public on GitHub',
		statusTone: 'muted',
		line: 'A pipeline that moves meaning, not just geometry, from Maya and Blender into Unreal: a material looks the same in the viewport as in the game, and game data arrives as real Unreal data.',
		facts: [
			{ value: '1/255', label: 'largest GPU vs. reference difference' },
			{ value: '38', label: 'validation rules, same code in every app' },
		],
		decisions: [
			'One shading library is generated for Maya, Blender, Unreal and a Python reference renderer, and CI fails if the GPU output drifts from the reference.',
			'“1:1” is defined as what Unreal receives, and a match command proves a Maya export and a Blender export give it identical actors, materials, game data, lighting and camera.',
			'Unit and axis changes are baked into the geometry instead of wrapped in a root transform, so collision, physics and Blueprint scale come out right in the engine.',
		],
		stack: ['Python', 'OpenUSD', 'HLSL and GLSL', 'NumPy', 'Maya', 'Blender', 'Unreal Engine'],
		// Both renders come from Parity itself (scripts/render-parity-compare.py):
		// its NumPy reference renderer, and its generated GLSL run on the GPU.
		thumb: '/media/thumbs/parity.webp',
		media: {
			type: 'compare',
			left: { src: '/media/parity-reference.webp', label: 'Python reference renderer' },
			right: { src: '/media/parity-gpu.webp', label: 'GPU shader' },
			alt: 'Nine material balls, six physically based and three stylized, from Parity’s material library. Left of the divider is Parity’s Python reference renderer; right of it is the generated shader running on the GPU. They differ by at most 1/255.',
		},
		// Made from Parity's own output: both renderers, a real `parity match`
		// run, and its HTML validation report.
		film: { video: '/media/parity-video.mp4', poster: '/media/parity-poster.jpg', runtime: '0:21' },
		link: { href: 'https://github.com/sn-Victor/parity-pipeline', label: 'Read the write-up' },
	},
	{
		id: 'pressure-crew',
		name: 'Pressure Crew',
		kind: 'Roblox · co-op power washing',
		status: 'In closed testing',
		statusTone: 'muted',
		line: 'Crews of 1 to 4 take jobs, clean properties to 100%, and spend what they earn on gear, a crew van, and cosmetics.',
		facts: [
			{ value: '1–4', label: 'players per crew' },
			{ value: '122', label: 'automated tests passing' },
		],
		decisions: [
			'Written in Luau with Rojo, so the whole game lives in git and is linted and tested outside Roblox Studio.',
			'Crews queue together on Solo, Duo, Trio and Squad pads, and everyone on a job shares one clean percentage.',
			'Weekly updates built in: a featured job, a Weekly Mega Job, and a Crew Season pass.',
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
		line: 'A shared customer texting inbox for a 9-person retail team, built so a text never fails when the database link drops.',
		facts: [
			{ value: '9', label: 'staff in one shared inbox' },
			{ value: '3', label: 'clients, one set of types' },
		],
		decisions: [
			'A text never waits on the database: if the link drops, the message still sends and the history write is queued and replayed.',
			'“Needs reply” is computed, not stored, so it clears itself the moment someone answers.',
			'Rebuilt a barely working web app into web, iOS and Android without breaking anyone’s sign-in.',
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
		line: 'Vendor bills from inbox to QuickBooks Online, unattended. Every bill is read twice and only posts when both reads agree to the cent.',
		facts: [
			{ value: '2', label: 'companies, every 5 minutes' },
			{ value: '50', label: 'versioned builds shipped' },
		],
		decisions: [
			'Two independent readers, an LLM and a rule-based parser, must agree to the cent before anything posts.',
			'A strict file-name convention is the backbone every other part of the system reads.',
			'A native menu-bar app turns every terminal command into a plain button for the bookkeeper.',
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
		line: 'Two Shopify stores served from one React codebase, replacing a store theme that had grown past 33,000 lines of CSS.',
		facts: [
			{ value: '1.1 s', label: 'Largest Contentful Paint' },
			{ value: '98 ms', label: 'Interaction to Next Paint' },
		],
		decisions: [
			'Commercial buyers sign in and the whole site switches to the wholesale store.',
			'Key pages are prerendered at build time, so every crawler gets real HTML.',
			'Around 200 legacy URLs redirect, so no old link breaks.',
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
			'Sole engineer on the storefront, the team messaging platform and the accounting pipeline: design, build, deployment and support.',
			'Integrated Shopify with the CounterPoint point of sale system, keeping inventory and pricing in sync.',
		],
	},
	{
		role: 'Co-Founder',
		org: 'Digital Labs 365',
		when: 'Nov 2024 – Present',
		points: [
			'Design and build websites for local businesses, with payments, booking and analytics.',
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
