## Is it for people or for AI agents?

Agents first: they can do the whole loop, from setting up a project to closing a ticket. The board and the command line are there for you to watch, plan and steer.

## Does the board update by itself?

Yes. Changes by agents, the command line, an editor or `git pull` appear without reloading, and moved cards are animated.

## Do I need git?

No. Any folder works. Git is what lets you share and review tickets.

## Do I need an account or an internet connection?

No account. Once installed, everything runs on your machine.

## Can my team see the board online?

No. Each person runs the app on their own copy of the repository. See [Working in a team](/docs/teams/).

## Can I import from Jira?

Not yet. Import reads markdown checklists.

## Can I get my data out?

It is already yours, as YAML files. You can also export JSON, CSV or a SQLite file. See [Queries and export](/docs/queries/).

## What if I stop using it?

Delete `.ticketbooth/`, or keep it: the files stay readable.

## How many projects can it handle?

It was built while tracking 45 projects and about 8,000 tickets on one machine.

## Can an agent delete tickets?

Not over MCP: there is no delete tool. An agent with a terminal can do anything you can.

## Where do I change the name and logo?

In [Settings and branding](/docs/settings/).

## Is it really free?

Yes. It is MIT licensed, with no paid tier, account or usage limit.

## Does it send any data anywhere?

Ticketbooth has no analytics and sends none of your data anywhere. Installing it downloads packages from the npm registry. If you build from source, Next.js collects its own anonymous build telemetry; set `NEXT_TELEMETRY_DISABLED=1` to turn that off.

## Can I use it without the web app?

Yes. Everything about tickets can be done from the command line or by an agent, apart from deleting.

## Can two agents work at once?

Yes. Writes are locked per project, so each change and new id is applied in turn.

## How do I back it up?

Commit `.ticketbooth/` and push. To keep your settings and project list too, copy `~/.ticketbooth/config.yaml` and `projects.yaml`.

## How do I report a bug or suggest something?

Open an issue in the repository. For security problems, see [Security](/docs/security/).
