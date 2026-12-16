// Body of the "Cloud Migration Checklist for Small Businesses" post. Markdown subset: ## and ### headings, paragraphs, "- " and "1. " lists, **bold**, [text](url). No tables, images, HTML or code blocks.
const body = `A cloud migration checklist for a small business covers five steps: list everything you run today, decide whether to move, replace, keep or retire each item, estimate the running costs, make a backup you have tested, and move in small phases with a way back at each stage. Working in this order keeps the move predictable and helps you avoid surprises on the first monthly bill.

## What should you inventory before moving to the cloud?

You cannot plan a move without knowing what you are moving. Start a spreadsheet with one row per system and fill in these details for each:

- **What it is:** for example, accounting software, a shared file drive, email, point-of-sale, an inventory database or your website.
- **Where it runs:** an office server, a staff laptop, a hosting company or an existing cloud service.
- **Who uses it** and how often. Also note what happens to the business if it stops for a day.
- **How much data it holds,** and whether that includes personal data about customers or staff.
- **What it connects to,** such as other software, printers, scanners, card machines or licence keys tied to one computer.
- **Who manages it,** and who holds the admin passwords.
- **What it costs now,** including hardware, licences, maintenance, electricity and internet.

This list often turns up systems nobody uses any more, and passwords only one person knows. Fix both before you go further.

## Which migration approach fits each system?

AWS describes seven migration strategies, often called the 7 Rs:

1. **Retire:** switch it off because it no longer adds value.
2. **Retain:** keep it where it is for now.
3. **Rehost:** move it to the cloud without changes, also called lift and shift.
4. **Relocate:** move a whole platform, such as virtual machines, to a cloud version of the same platform.
5. **Repurchase:** replace it with a different product, often a software-as-a-service subscription.
6. **Replatform:** move it with small changes, such as using a managed database instead of running your own.
7. **Refactor:** redesign it to use cloud-native features.

For a small business, the practical choice for each system is often one of retire, retain, rehost or repurchase. Moving shared files to a cloud storage service, or desktop accounting software to an online version, are both repurchase decisions.

AWS calls refactoring the most complex and costly strategy. For large migrations it recommends moving first and modernizing after the move is complete. The same advice suits a small business: get the system running safely in the cloud first, then improve it.

## What should you not move to the cloud?

Not everything belongs in the cloud, and not everything needs to move at once. AWS lists common reasons to keep an application where it is, including:

- it depends on special hardware that has no cloud equivalent
- it was recently upgraded, so moving it can wait until the next refresh
- moving it brings no business value, for example a tool used by only a few internal people
- you need to meet data residency requirements
- it needs a detailed assessment before anyone can move it safely

Add your own checks. Does the software licence allow cloud hosting? Does the system need a fast local connection to devices in your shop or office? Is some of the data old enough that you should delete it instead of moving it?

If you handle personal data, check where it will be stored. Sri Lanka's Personal Data Protection Act, No. 9 of 2022, has rules on processing personal data outside Sri Lanka. A Gazette order published on 22 July 2026 appointed 1 January 2027 as the date on which Part I and Part III of the Act come into operation.

In the Act as first published, the cross-border rules sit in Part III. The Act was amended in 2025, so read the current text on the Data Protection Authority website, or take legal advice, before you choose where to store customer data. This article is general information, not legal advice.

## What costs should you watch in the cloud?

Cloud costs are easy to start and easy to forget. Watch these in particular:

- **Servers left running.** A virtual server bills while it is on, whether or not anyone uses it.
- **Data transfer out.** Providers often charge for data leaving their network. On AWS, for example, data transferred out to the internet is charged, with 100 GB per month free across services, according to its EC2 pricing page. Check your own provider's terms.
- **Storage that grows quietly,** such as old backups, snapshots and log files.
- **Per-user subscriptions** for staff who have left.
- **Currency.** If your provider bills in a foreign currency, exchange rate changes affect your monthly cost.

Set spending alerts on day one. AWS Budgets, for example, can alert you on actual spend and on forecast spend before it happens. AWS notes there can be a delay between using a resource and getting the alert, so set the threshold below your real limit.

Compare the expected monthly cost with what you pay today, including hardware you will no longer need to replace. Some systems cost more in the cloud. That is fine if the gain in reliability or access is worth it, but decide that on purpose.

## How should you handle backups during a cloud migration?

Make a full backup of every system before you start, and restore it once to prove it works. A backup you have never restored is a guess.

Moving to the cloud does not mean your data is backed up. AWS describes a shared responsibility model: AWS secures the infrastructure that runs its services, and the customer secures what they put in it. For a virtual server, that includes the operating system, its updates, the applications, firewall settings and access permissions. For storage services, it includes your data, encryption and who has access.

In practice:

- keep at least one backup outside the main cloud account
- protect backup accounts with multi-factor authentication
- schedule a restore test, for example every quarter, and write down the result

## How do you plan a phased cutover?

Move in small steps, starting with the system that would cause the least trouble if something went wrong.

1. **Run a pilot.** Move one low-risk system, such as one team's shared files, and let staff use it for a week or two.
2. **Group the rest into waves.** Move systems that depend on each other together.
3. **Pick a quiet time** for each cutover, and tell staff what will change and when.
4. **Freeze changes** on the old system during the final copy, so nothing is lost.
5. **For a website move,** lower the DNS time-to-live a day or two before, so the switch takes effect quickly.
6. **Write a rollback plan** with a clear decision point, for example: if orders cannot be placed within two hours, switch back.
7. **Keep the old system read-only** for a while after cutover. Retire it and securely wipe the disks only when you are sure nothing is missing.

## What should you do after the move?

The work does not end at cutover. In the first few weeks:

- turn on multi-factor authentication for every admin account, and give staff only the access they need
- review the bill weekly until it settles
- document what runs where, who manages it and how to restore it
- remove old accounts, licences and hardware you no longer need

Once things are stable, look again at systems you rehosted. Some may be cheaper or easier to run after a small replatforming step.

If you want help planning the phases, see [cloud solutions](/en/services/cloud-solutions). For ongoing monitoring, updates and backups after the move, see [managed IT services](/en/services/managed-it). You can also [contact the team](/en/contact) to talk through your inventory.

## Key takeaways

- List every system, its data, its connections and its owner before deciding anything.
- For each system, choose to retire, retain, rehost or repurchase. Leave redesigns until after the move.
- Set spending alerts on day one, and watch running servers, data transfer and storage growth.
- The cloud does not back up your data for you. Keep a tested backup outside the main account.
- Move in phases, starting with a low-risk pilot, and keep a written rollback plan for each step.

## Sources

- [AWS Prescriptive Guidance: About the migration strategies](https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html)
- [AWS: Shared Responsibility Model](https://aws.amazon.com/compliance/shared-responsibility-model/)
- [AWS: Amazon EC2 On-Demand pricing (data transfer)](https://aws.amazon.com/ec2/pricing/on-demand/)
- [AWS: Managing your costs with AWS Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html)
- [Gazette Extraordinary No. 2498/16 (22 July 2026), Personal Data Protection Act order](https://www.dpa.gov.lk/Gazet/2498-16_E.pdf)
- [Personal Data Protection Act, No. 9 of 2022 (English text)](https://www.dpa.gov.lk/acts/Data%20Protection%20Act%20SL%20-%20English%20%282%29.pdf)
- [Data Protection Authority of Sri Lanka](https://dpa.gov.lk/)
`;
export default body;
