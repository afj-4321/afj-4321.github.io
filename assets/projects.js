// Project content. Review public claims before publication.

const projects = [
    {
        title: 'Identity, without the manual work.',
        type: 'Identity lifecycle automation',
        cats: ['software', 'automation'],
        desc: 'Student account provisioning, reconciliation, and credential delivery across enterprise systems.',
        tech: 'C# / PowerShell / SQL / Directory services',
        flow: [
            'Student records',
            'Eligibility & validation',
            'Identity provisioning',
            'Credential workflow',
        ],
        problem:
            'Student identities must remain consistent across academic records and directory services, even when a student returns or their status changes.',
        role: 'Developed and tested account lifecycle automation with collision checks, eligibility rules, reconciliation, dry-run safeguards and a credential delivery workflow.',
        outcome:
            'A more repeatable approach to account provisioning, with explicit validation and traceability rather than ad hoc account changes.',
    },
    {
        title: 'From enrollment to access.',
        type: 'Learning management system (LMS) integration',
        cats: ['software', 'automation'],
        desc: 'Automated course creation, enrollment updates, and orientation access for a learning management system (LMS).',
        tech: 'LMS / PowerShell / SQL / Scheduled integration',
        flow: [
            'Academic records',
            'Term & enrollment rules',
            'Course and user updates',
            'Learning access',
        ],
        problem:
            'Academic schedules and student enrollment change continuously. Learning platform access must follow those changes without constant manual coordination.',
        role: 'Maintain and improve scheduled course and enrollment integrations, including term-based processing, enrollment deltas and orientation workflows.',
        outcome:
            'Repeatable course and enrollment processing, with targeted validation for exceptions and changing academic requirements.',
    },
    {
        title: 'Connecting the employee lifecycle.',
        type: 'API & backend services',
        cats: ['software', 'automation'],
        desc: 'HR system integrations and scheduled employee data exchange through custom backend services.',
        tech: 'C# / .NET / REST / OAuth / SQL',
        flow: [
            'HR platform',
            'Authenticated API',
            'Validated data staging',
            'Enterprise workflows',
        ],
        problem:
            'HR and enterprise systems need reliable employee data without duplicating manual data entry.',
        role: 'Maintain an existing .NET API integration and support authenticated data exchange, staged employee workflows and service troubleshooting.',
        outcome:
            'A structured integration layer that supports downstream employee processes and makes data exchange easier to troubleshoot.',
    },
    {
        title: 'A better front door.',
        type: 'Application development',
        cats: ['software'],
        desc: 'Self-service portal enhancements that make common student tasks easier to find.',
        tech: 'Web applications / HTML / CSS / JavaScript',
        flow: ['User needs', 'Portal interface', 'Navigation & links', 'Student services'],
        problem:
            'A self-service portal is only useful if people can find the right service without unnecessary steps.',
        role: 'Implemented and verified homepage card and navigation changes in the student self-service application. Worked within the existing platform rather than rebuilding it.',
        outcome:
            'A clearer entry point to existing services and a practical way to adapt an enterprise application to local needs.',
    },
    {
        title: 'Requests that move themselves.',
        type: 'Business process automation',
        cats: ['automation'],
        desc: 'Administrative requests and approval workflows using enterprise collaboration tools.',
        tech: 'Workflow automation / Collaboration platforms / Approvals',
        flow: ['Request intake', 'Workflow rules', 'Approval routing', 'Status & tracking'],
        problem:
            'Requests and approvals can become fragmented when they rely on email and manual tracking.',
        role: 'Developed workflow automation and collaboration solutions to organize requests, route approvals and make operational status more visible.',
        outcome:
            'A consistent workflow for stakeholders and fewer repetitive administrative steps.',
    },
    {
        title: 'Infrastructure built to last.',
        type: 'Hybrid infrastructure engineering',
        cats: ['infra', 'resilience'],
        desc: 'Device provisioning, endpoint management and software distribution.',
        tech: 'Server administration / Endpoint management / Network-based deployment',
        flow: [
            'Infrastructure needs',
            'Platform configuration',
            'Deployment & validation',
            'Ongoing operations',
        ],
        problem:
            'Hybrid environments require compatible deployment, security and management processes across different device and server platforms.',
        role: 'Built network-based operating system deployment and software caching services; implemented endpoint protection and centralized device management as separate initiatives.',
        outcome:
            'Infrastructure that supports network-based deployment, centralized administration and software distribution.',
    },
    {
        title: 'Modernizing campus operations.',
        type: 'Enterprise platform implementation',
        cats: ['infra', 'software'],
        desc: 'Technical implementation of campus dining and retail systems, coordinating vendor requirements.',
        tech: 'Enterprise applications / ERP / Data integration',
        flow: [
            'Business requirements',
            'Platform configuration',
            'Integration & testing',
            'Operational handoff',
        ],
        problem:
            'Replacing a business-critical platform requires translating operational needs into working technical configurations.',
        role: 'Served as the primary technical implementer for campus meal plan modernization and campus store technology deployment, working with vendors and institutional stakeholders.',
        outcome:
            'New operational platforms configured to support institutional dining and retail workflows.',
    },
    {
        title: 'Built for the long run.',
        type: 'Infrastructure resilience',
        cats: ['infra', 'resilience'],
        desc: 'Server lifecycle engineering, service validation and recovery readiness.',
        tech: 'Server administration / Service validation / Infrastructure operations',
        flow: [
            'Service requirements',
            'Server environments',
            'Validate functionality',
            'Operational readiness',
        ],
        problem:
            'Reliable services depend on maintainable server environments and repeatable operational procedures.',
        role: 'Worked on enterprise server restoration, clean server builds and validation of service functionality as part of broader infrastructure responsibilities.',
        outcome:
            'Practical experience with server lifecycle operations, recovery techniques and dependable service delivery.',
    },
    {
        title: 'Moving the mailbox.',
        type: 'Cloud migration',
        cats: ['infra', 'software'],
        desc: 'Supporting a campus-wide transition to cloud email and the work that follows.',
        tech: 'Cloud messaging / Mail migration / PowerShell',
        flow: [
            'Migration preparation',
            'Mailbox transition',
            'Issue resolution',
            'Ongoing support',
        ],
        problem:
            'Moving email to a new platform affects how people communicate every day. The migration itself is only one part of the work.',
        role: 'Contributed to the campus-wide email migration, including planning, troubleshooting and post-migration support. Maintain cloud messaging administrative workflows and investigate mailbox and mail-flow behavior.',
        outcome:
            'Experience supporting a large organizational service transition and maintaining the resulting cloud messaging environment.',
    },
    {
        title: 'Making the right call.',
        type: 'Enterprise voice / Migration engineering',
        cats: ['infra', 'automation'],
        desc: 'Reconciling directory records and phone-system assignments for a voice platform migration.',
        tech: 'Enterprise VoIP / Directory services / PowerShell',
        flow: [
            'Existing phone records',
            'Directory reconciliation',
            'Routing requirements',
            'Migration preparation',
        ],
        problem:
            'Phone numbers, shared lines and directory records need to agree before an organization can move calling services to another platform.',
        role: 'Reconciled existing phone records against directory data, identified assignment conflicts and reviewed shared calling requirements; developed group membership automation to support migration preparation.',
        outcome:
            'A clearer inventory of calling requirements and a repeatable approach to preparing assignments for a new voice platform.',
    },
    {
        title: 'Data that arrives where it belongs.',
        type: 'Data engineering & integration',
        cats: ['software', 'automation'],
        desc: 'Maintaining scheduled data pipelines across independent enterprise applications.',
        tech: 'SQL / ETL / Scheduled integrations / SFTP',
        flow: [
            'Source systems',
            'Transform & validate',
            'Scheduled exchange',
            'Destination systems',
        ],
        problem:
            'Different enterprise applications often need the same information in different formats and on different schedules.',
        role: 'Build and maintain SQL queries, ETL processes and scheduled data exchanges; troubleshoot failed transfers and investigate inconsistencies in downstream systems.',
        outcome: 'Repeatable data delivery and a clearer path to diagnosing integration problems.',
    },
    {
        title: 'Small details, fewer loose ends.',
        type: 'CRM workflow automation',
        cats: ['software', 'automation'],
        desc: 'Using validated ERP data to keep administrative checklist workflows consistent.',
        tech: 'ERP / CRM / SQL',
        flow: ['Source records', 'Eligibility & checks', 'Staged export', 'CRM workflow'],
        problem:
            'Administrative completion tracking becomes unreliable when source information and CRM workflows drift apart.',
        role: 'Developed SQL-based eligibility and completion logic for a CRM checklist workflow, including handling missing records and validating the conditions used in exports.',
        outcome:
            'A more consistent approach to updating completion indicators and identifying records that need follow-up.',
    },
];
const sideProjects = [
    {
        title: 'A little less inbox work.',
        type: 'Personal automation',
        cats: ['personal'],
        desc: 'A small email-routing tool with scheduled execution and duplicate prevention.',
        tech: 'Google Apps Script / JavaScript / Gmail',
        flow: [
            'Matching messages',
            'Check processed IDs',
            'Forward selected mail',
            'Record completion',
        ],
        problem:
            'Messages from a known sender group needed to be forwarded without enabling blanket account forwarding.',
        role: 'Built and tested an Apps Script workflow that selects matching messages, forwards them on a schedule, and tracks processed items to avoid duplicate forwards.',
        outcome:
            'A narrowly scoped automation that runs without having to manually forward the same messages.',
    },
    {
        title: 'The next layer: self-hosting.',
        type: 'Personal lab / Roadmap',
        cats: ['personal'],
        desc: 'Designing a home environment for local storage, media, and isolated services.',
        tech: 'Proxmox / NAS / Jellyfin / Docker (planned)',
        flow: [
            'Network foundation',
            'Storage & compute',
            'Containerized services',
            'Remote access',
        ],
        problem:
            'I want to learn how to operate useful services on my own hardware without making the network difficult to maintain.',
        role: 'Planned the architecture around the network foundation, repurposed servers, local storage, and a media service. The service deployment is the next phase, not a completed build.',
        outcome:
            'A roadmap for experimenting with virtualization, storage, containers and remote access while learning how to keep services manageable.',
    },
    {
        title: 'A little corner of the web.',
        type: 'Personal web project / Ongoing',
        cats: ['personal'],
        desc: 'An interactive portfolio built around engineering stories instead of a conventional resume page.',
        tech: 'HTML / CSS Grid / JavaScript / SVG / AI-assisted development',
        flow: [
            'Content & direction',
            'Interactive prototypes',
            'Browser testing',
            'Iterative refinement',
        ],
        problem:
            'I wanted a place to share what I build and invite conversations, without another cookie-cutter portfolio.',
        role: 'Defined the visual direction, selected and refined project stories, and used AI-assisted development to iterate on a static site with interactive diagrams, searchable case studies, browser-based experiments, and responsive layouts.',
        outcome:
            'A personal website that can grow with my projects, with a focus on readable content and a design that feels like me.',
    },
];

// Conceptual walkthrough annotations for the existing public project flows.
const walkthroughNotes = [
    [
        'Academic records provide the starting point: the student and their current status.',
        'Eligibility rules decide whether an account change is appropriate; collision checks help preserve existing identities.',
        'Provision or reconcile the directory account according to the validated record. Dry runs allow changes to be reviewed first.',
        'Credential delivery is a separate workflow, so account creation and communication can be tracked independently.',
    ],
    [
        'Course and enrollment information originates in the academic records.',
        'Term boundaries, enrollment status and timing determine which records need processing.',
        'Scheduled processes synchronize courses, users and enrollment changes; exceptions need targeted review.',
        'Learners can access the courses and orientation resources relevant to their enrollment.',
    ],
    [
        'Employee records provide the data needed by downstream applications.',
        'An authenticated API makes it possible to retrieve employee information without manual file handling.',
        'Staging separates incoming data from the processes that consume it, allowing validation before use.',
        'Scheduled integrations supply the information needed by other institutional workflows.',
    ],
    [
        'Start with the information and services students need to reach.',
        'Customize the portal interface to make those services easier to find.',
        'Organize navigation and links around the intended user journey.',
        'The portal becomes a more useful entry point for existing student services.',
    ],
    [
        'A request enters a structured workflow rather than relying solely on an email thread.',
        'Rules determine what information is needed and which path the request should take.',
        'The appropriate person receives the approval request.',
        'Status and tracking give stakeholders a clearer view of the request.',
    ],
    [
        'Identify the deployment and management needs of devices in a hybrid environment.',
        'Configure the endpoint or infrastructure service for the intended task.',
        'Test device provisioning, software distribution or management behavior before relying on it.',
        'Maintain the service as devices, applications and operating requirements change.',
    ],
    [
        'Translate dining and retail operational needs into technical requirements.',
        'Configure the replacement platform with the relevant vendor and stakeholders.',
        'Validate integrations and the workflows that depend on them.',
        'Hand off the operational platform with its technical configuration in place.',
    ],
    [
        'Understand the service requirements before making changes to its hosting environment.',
        'Work with server builds and restoration techniques as appropriate to the environment.',
        'Verify that the required services and applications behave as expected.',
        'Maintain dependable server environments and repeatable operating procedures.',
    ],
    [
        'Identify dependencies and prepare for the messaging transition.',
        'Support the movement of mailboxes to the target cloud service.',
        'Investigate issues that surface during or after the transition.',
        'Continue administering the cloud messaging service and its operational workflows.',
    ],
    [
        'Collect existing phone assignments and shared-line information.',
        'Compare those records with directory information to identify inconsistencies.',
        'Review calling and routing requirements for affected users and groups.',
        'Prepare assignments and membership automation to support the migration.',
    ],
    [
        'Identify which source system provides the required records.',
        'Use SQL and transformation rules to shape and validate the data.',
        'Run the exchange on the appropriate schedule and investigate transfer failures.',
        'Deliver the data to the applications that need it and check downstream consistency.',
    ],
    [
        'Start with the relevant institutional records used by the checklist workflow.',
        'Evaluate eligibility and completion rules, including cases where information is missing.',
        'Stage the selected records in the required export format.',
        'Use the export to support consistent completion indicators in the CRM.',
    ],
    [
        'The script finds messages that match a narrowly defined sender or subject pattern.',
        'Previously processed message IDs are checked before forwarding.',
        'Only the selected messages are forwarded to the intended recipient.',
        'Record completion so the next scheduled run can avoid duplicates.',
    ],
    [
        'The network is the foundation for the planned services.',
        'The next step is to assess available compute and storage hardware.',
        'Containerized and media services are planned experiments, not completed deployments.',
        'Remote access is a future step once the local services are ready.',
    ],
    [
        'Choose the visual direction and project stories before implementing the interface.',
        'Prototype diagrams and browser experiments with HTML, CSS, JavaScript and SVG.',
        'Check the interactions, navigation, layout and accessibility at different screen widths.',
        'Refine the design and content in response to feedback, keeping the source maintainable.',
    ],
];
[...projects, ...sideProjects].forEach((p, i) => (p.walkthrough = walkthroughNotes[i]));

// Independently written teaching examples.
const codeSamples = [
    {
        id: 'provision',
        language: 'PowerShell',
        file: 'provision.ps1',
        title: 'Plan before writing',
        description:
            'Validate a fictional identity and return a plan. No directory commands or external writes are performed.',
        source: 'function Get-AccountPlan {\n    param([string]$User, [bool]$Exists,\n          [switch]$DryRun)\n\n    if ([string]::IsNullOrWhiteSpace($User)) {\n        throw \'A username is required.\'\n    }\n    if ($Exists) { return "Skip: $User" }\n    if ($DryRun) { return "Would create: $User" }\n    return "Simulated create: $User"\n}\n\nGet-AccountPlan -User \'demo.user\' -Exists $false -DryRun',
        output: 'Would create: demo.user',
        project: 'identity-without-the-manual-work',
        stages: {
            1: [5, 7],
            2: [8, 10],
        },
        run: null,
    },
    {
        id: 'enrollment',
        language: 'Python',
        file: 'reconcile.py',
        title: 'Calculate a delta',
        description:
            'Set differences produce a repeatable list of additions and removals without changing any accounts.',
        source: 'desired = {"course-a", "course-b"}\ncurrent = {"course-b", "course-c"}\n\nadd = sorted(desired - current)\nremove = sorted(current - desired)\n\nprint("Add:", ", ".join(add))\nprint("Remove:", ", ".join(remove))',
        output: 'Add: course-a\nRemove: course-c',
        project: 'from-enrollment-to-access',
        stages: {
            1: [1, 2],
            2: [4, 5],
            3: [7, 8],
        },
        run: null,
    },
    {
        id: 'api',
        language: 'C#',
        file: 'ApiResponse.cs',
        title: 'Check the response',
        description:
            'Use an in-memory HTTP handler to demonstrate a response check and deserialization without making a network request. The example uses .NET 8.',
        source: 'using System.Net;\nusing System.Net.Http.Json;\n\nusing var client = new HttpClient(new DemoHandler());\nusing var response = await client.GetAsync("https://example.invalid/demo");\nresponse.EnsureSuccessStatusCode();\nvar record = await response.Content.ReadFromJsonAsync<DemoRecord>();\nConsole.WriteLine(record?.Id ?? "Missing record");\n\nrecord DemoRecord(string Id);\nclass DemoHandler : HttpMessageHandler\n{\n    protected override Task<HttpResponseMessage> SendAsync(\n        HttpRequestMessage request, CancellationToken token)\n    {\n        var result = new HttpResponseMessage(HttpStatusCode.OK)\n        {\n            Content = JsonContent.Create(new DemoRecord("DEMO-01"))\n        };\n        return Task.FromResult(result);\n    }\n}',
        output: 'DEMO-01',
        project: 'connecting-the-employee-lifecycle',
        stages: {
            1: [4, 6],
            2: [7, 8],
        },
        run: null,
    },
    {
        id: 'portal',
        language: 'JavaScript',
        file: 'navigation.js',
        title: 'Find the right link',
        description:
            'Filter a fictional set of portal links with a case-insensitive search. Run the example to see the matching labels.',
        source: 'const links = ["Course schedule", "Account settings", "Help desk"];\nconst query = "course";\nconst matches = links.filter(label =>\n  label.toLowerCase().includes(query.toLowerCase())\n);\nconsole.log(matches.join("\\n"));',
        output: 'Course schedule',
        project: 'a-better-front-door',
        stages: {
            1: [1, 2],
            2: [3, 5],
        },
        run: 'portal',
    },
    {
        id: 'health',
        language: 'PowerShell',
        file: 'health.ps1',
        title: 'Check readiness',
        description:
            'Summarize fictional service status records without querying or modifying real services.',
        source: "$services = @(\n    [pscustomobject]@{ Name='Web'; State='Running' }\n    [pscustomobject]@{ Name='Worker'; State='Stopped' }\n)\n\n$services | ForEach-Object {\n    $status = if ($_.State -eq 'Running') {\n        'Ready'\n    } else { 'Needs review' }\n    \"{0}: {1}\" -f $_.Name, $status\n}",
        output: 'Web: Ready\nWorker: Needs review',
        project: 'built-for-the-long-run',
        stages: {
            2: [6, 10],
            3: [10, 11],
        },
        run: null,
    },
    {
        id: 'sql',
        language: 'SQL',
        file: 'transform.sql',
        title: 'Normalize incoming records',
        description:
            'A common table expression trims and normalizes fictional values, then filters incomplete rows. Portable SQLite example.',
        source: "WITH incoming(id, label) AS (\n    VALUES (1, '  Alpha '), (2, ''), (3, 'Beta')\n), cleaned AS (\n    SELECT id, LOWER(TRIM(label)) AS label\n    FROM incoming\n)\nSELECT id, label\nFROM cleaned\nWHERE label <> ''\nORDER BY id;",
        output: '1 | alpha\n3 | beta',
        project: 'data-that-arrives-where-it-belongs',
        stages: {
            1: [1, 6],
            2: [7, 10],
        },
        run: null,
    },
    {
        id: 'dedupe',
        language: 'JavaScript',
        file: 'dedupe.js',
        title: 'Avoid duplicate work',
        description:
            'Select unprocessed fictional message IDs. The example does not access a mailbox or send messages.',
        source: 'const messages = ["m1", "m2", "m2", "m3"];\nconst seen = new Set(["m1"]);\nconst queue = [];\nfor (const id of messages) {\n  if (seen.has(id)) continue;\n  queue.push(id);\n  seen.add(id);\n}\nconsole.log(queue.join(", "));',
        output: 'm2, m3',
        project: 'a-little-less-inbox-work',
        stages: {
            1: [2, 5],
            2: [6, 7],
        },
        run: 'dedupe',
    },
    {
        id: 'svg',
        language: 'JavaScript',
        file: 'signal.js',
        title: 'Move along a path',
        description:
            'Interpolate points along a small fictional signal path. This is a simplified version of the geometry behind browser animations.',
        source: 'function interpolate(a, b, t) {\n  return a.map((value, i) => value + (b[i] - value) * t);\n}\nconst start = [10, 20];\nconst end = [90, 60];\nfor (const t of [0, 0.5, 1]) {\n  console.log(interpolate(start, end, t).join(", "));\n}',
        output: '10, 20\n50, 40\n90, 60',
        project: 'a-little-corner-of-the-web',
        stages: {
            1: [1, 7],
        },
        run: 'svg',
    },
    {
        id: 'c',
        language: 'C',
        file: 'bounds.c',
        title: 'Read a buffer safely',
        description: 'Check an index against the actual length of a byte buffer before reading it.',
        source: '#include <stdio.h>\n#include <stddef.h>\n\nint main(void) {\n    unsigned char bytes[] = { 0x10, 0x2A, 0xFF };\n    size_t index = 1;\n    size_t length = sizeof bytes / sizeof bytes[0];\n    if (index < length) {\n        printf("0x%02X\\n", (unsigned)bytes[index]);\n    }\n    return 0;\n}',
        output: '0x2A',
        project: null,
        stages: {},
        run: null,
    },
    {
        id: 'asm',
        language: 'Assembly',
        file: 'sum.s',
        title: 'A few instructions',
        description:
            'A small x86-64 GNU assembler function using the System V calling convention. Called with (7, 5), it returns 12 in EAX.',
        source: '.text\n.globl add_demo\nadd_demo:\n    movl %edi, %eax\n    addl %esi, %eax\n    ret',
        output: 'add_demo(7, 5) → 12',
        project: null,
        stages: {},
        run: null,
    },
];
