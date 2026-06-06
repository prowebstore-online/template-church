# Church Template for ProWebStore

Full-featured church website template with 19 content types, 16 pages, and 19 admin views.

## What's Included

### Content Types (19)

Staff, Sermon Series, Sermons, Events, Event Registration, Ministries, Small Groups, Beliefs, Giving Funds, Prayer Requests, Volunteer Signups, Connect Cards, Service Times, News Posts, Kids Programs, Photo Albums, Testimonies, Newsletter Signups, Missionaries.

### Pages (16)

Home, Sermons, Events, News, Ministries, Small Groups, Give, Prayer, Volunteer, Kids, Gallery, Stories, Missions, Watch Live, About/Beliefs, Visit.

### Works for all Christian traditions

Non-denominational, Catholic, mainline, evangelical, Pentecostal — role types include Pastor, Priest, Elder, Deacon, Vestry, Council.

## Usage

This template is used by the ProWebStore provisioning system. When a user creates a church site, the `scaffold/` files are copied into their new repo and the seed data is applied to D1.

## Development

```bash
cd scaffold
bun install
bun run db:migrate
bun run db:seed
bun run dev
```

## Quality

Run quality checks:

```bash
bun test
vcqa
```

## License

MIT
