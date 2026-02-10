/**
 * ScriptDeck — Demo Data
 * Generic SaaS sales script for demo purposes.
 * All content is fictional — no real companies or individuals referenced.
 */

export const defaultScript = {
    steps: [
        {
            id: 'step1',
            title: '1. Opening',
            content: `
                <h2>Introduction</h2>
                <p>Hi, am I speaking with <span class="hl-key">[Customer Name]</span>?</p>
                <p>Great! My name is <span class="hl-key">[Your Name]</span> calling from <span class="hl-value">[Company Name]</span>. How are you doing today?</p>
                
                <blockquote>💡 Build rapport — acknowledge their response before transitioning to the reason for the call.</blockquote>

                <h2>Reason for the Call</h2>
                <p>The reason I'm reaching out is that I noticed your company has been <span class="hl-key">growing rapidly</span> and I wanted to share how our platform has helped similar companies <span class="hl-value">reduce operational costs by up to 40%</span>.</p>

                <h2>Permission</h2>
                <p>Do you have a quick <span class="hl-warn">2 minutes</span> so I can explain how this works? I promise it'll be worth your time.</p>
            `
        },
        {
            id: 'step2',
            title: '2. Discovery',
            content: `
                <h2>Discovery Questions</h2>
                <p>Before I dive in, I'd love to understand your current setup a bit better:</p>
                <ol>
                    <li>What <span class="hl-key">tools or systems</span> are you currently using for <span class="hl-value">[problem area]</span>?</li>
                    <li>How much time does your team spend on <span class="hl-warn">manual processes</span> each week?</li>
                    <li>What's been your <span class="hl-key">biggest challenge</span> in scaling operations?</li>
                    <li>If you could wave a magic wand, what <span class="hl-value">one thing</span> would you change?</li>
                </ol>

                <blockquote>📝 Listen actively. Repeat back key pain points to show understanding.</blockquote>

                <h2>Notes</h2>
                <ul>
                    <li>Current tool: ___</li>
                    <li>Pain point: ___</li>
                    <li>Decision timeline: ___</li>
                </ul>
            `
        },
        {
            id: 'step3',
            title: '3. Pain Points',
            content: `
                <h2>Acknowledge & Amplify</h2>
                <p>I hear you. A lot of our clients were in the <span class="hl-key">same situation</span> before they switched:</p>
                <ul>
                    <li><span class="hl-warn">Manual data entry</span> consuming hours every week</li>
                    <li><span class="hl-warn">No real-time visibility</span> into key metrics</li>
                    <li><span class="hl-warn">Scaling headcount</span> just to keep up with growth</li>
                </ul>

                <h2>Cost of Inaction</h2>
                <p>The real question is: <span class="hl-cta">what's the cost of NOT solving this?</span></p>
                <p>Every month you stay on a manual process, you're losing roughly <span class="hl-value">$X in productivity</span> and <span class="hl-value">Y hours of engineering time</span>.</p>
            `
        },
        {
            id: 'step4',
            title: '4. Solution',
            content: `
                <h2>How We Help</h2>
                <p>Our platform does three things really well:</p>
                <ol>
                    <li><span class="hl-value">Automates</span> repetitive workflows — no more manual data entry</li>
                    <li>Provides <span class="hl-value">real-time dashboards</span> so you always know where things stand</li>
                    <li><span class="hl-value">Integrates</span> with your existing stack (Slack, Jira, Salesforce, etc.)</li>
                </ol>

                <h2>Social Proof</h2>
                <p>Companies like <span class="hl-key">[Reference Company]</span> saw:</p>
                <ul>
                    <li><span class="hl-value">40% reduction</span> in operational costs within 3 months</li>
                    <li><span class="hl-value">60% faster</span> reporting and decision-making</li>
                    <li><span class="hl-value">2x improvement</span> in team throughput</li>
                </ul>
            `
        },
        {
            id: 'step5',
            title: '5. Pricing',
            content: `
                <h2>Investment</h2>
                <p>Our plans start at <span class="hl-value">$X/month</span> for teams up to 10 users.</p>
                <p>For your team size, the <span class="hl-key">Growth plan</span> at <span class="hl-value">$Y/month</span> would be the best fit because it includes:</p>
                <ul>
                    <li>Unlimited workflows</li>
                    <li>Advanced analytics dashboard</li>
                    <li>Priority support</li>
                    <li>Custom integrations</li>
                </ul>

                <h2>ROI Frame</h2>
                <p>If this saves your team just <span class="hl-value">10 hours per week</span>, that's <span class="hl-value">$X saved monthly</span> — the platform pays for itself <span class="hl-cta">in the first 30 days</span>.</p>
            `
        },
        {
            id: 'step6',
            title: '6. Objection Handling',
            content: `
                <h2>Common Objections</h2>
                
                <h3>"We're too busy right now"</h3>
                <p>I totally understand. But think of it this way — <span class="hl-key">the longer you wait, the more time you lose</span>. Our onboarding takes less than <span class="hl-value">30 minutes</span> and we handle the heavy lifting.</p>

                <h3>"We need to think about it"</h3>
                <p>Absolutely, this is a big decision. <span class="hl-cta">What specific questions</span> can I help answer right now to make that decision easier?</p>

                <h3>"It's too expensive"</h3>
                <p>I hear you on budget concerns. Let's look at the <span class="hl-value">cost per employee per month</span> — it's less than a coffee per day. And the <span class="hl-value">ROI typically shows within 30 days</span>.</p>

                <h3>"We already have a solution"</h3>
                <p>That's great! Many of our clients switched from <span class="hl-key">[Competitor]</span> because they found our <span class="hl-value">automation capabilities 3x more powerful</span>. Would you be open to a side-by-side comparison?</p>
            `
        },
        {
            id: 'step7',
            title: '7. Close',
            content: `
                <h2>Trial Close</h2>
                <p>Based on everything we've discussed, it sounds like the <span class="hl-key">Growth plan</span> would solve your <span class="hl-value">[specific pain point]</span> issue. Does that sound right?</p>

                <h2>Call to Action</h2>
                <p><span class="hl-cta">I'd love to set up a 15-minute demo with your team.</span> What does your calendar look like this week?</p>

                <h2>Alternatives</h2>
                <ul>
                    <li>Start with a <span class="hl-value">14-day free trial</span> — no credit card needed</li>
                    <li>Schedule a <span class="hl-value">custom demo</span> with our solutions team</li>
                    <li>I'll send over a <span class="hl-key">case study</span> relevant to your industry</li>
                </ul>

                <blockquote>⚡ Always offer at least 2 next steps — give the prospect a choice, not a yes/no.</blockquote>
            `
        },
        {
            id: 'step8',
            title: '8. Wrap-Up',
            content: `
                <h2>Confirm Next Steps</h2>
                <p>Let me recap what we agreed on:</p>
                <ul>
                    <li>I'll send you <span class="hl-key">[resource/case study]</span> by end of day</li>
                    <li>We have a <span class="hl-value">[demo/trial]</span> scheduled for <span class="hl-key">[date/time]</span></li>
                    <li>You'll loop in <span class="hl-key">[decision maker]</span> before our next call</li>
                </ul>

                <h2>Sign-Off</h2>
                <p>Thanks so much for your time today, <span class="hl-key">[Customer Name]</span>. I'm really excited about what this could do for your team. Talk soon!</p>

                <blockquote>📧 Send a recap email within 1 hour of the call.</blockquote>
            `
        }
    ]
};

export const defaultRebuttals = [
    {
        cat: 'trust',
        title: '"How do I know this is legitimate?"',
        body: 'Great question! We\'re backed by <span class="hl-value">[Investors]</span> and trusted by over <span class="hl-value">500+ companies</span> including [Client Names]. I can share our security certifications and client references right now.'
    },
    {
        cat: 'trust',
        title: '"Can I speak to a current customer?"',
        body: 'Absolutely! We have a customer advisory board and I can connect you with a reference in your industry. We also have <span class="hl-value">case studies on our website</span> with verified results.'
    },
    {
        cat: 'objection',
        title: '"We\'re under contract with another vendor"',
        body: 'I understand contracts can be tricky. What we often do is <span class="hl-key">start with a parallel pilot</span> so you can compare results. When does your current contract end? We can plan the transition accordingly.'
    },
    {
        cat: 'objection',
        title: '"I need to talk to my team/boss first"',
        body: 'That makes total sense — this is a team decision. <span class="hl-cta">Would it help if I put together a one-pager</span> that summarizes everything we discussed? That way it\'s easy to share with your team.'
    },
    {
        cat: 'objection',
        title: '"Send me an email and I\'ll get back to you"',
        body: 'Happy to send that over! But I find that emails can get buried. <span class="hl-key">Can we pencil in a 10-minute follow-up call?</span> That way I can answer any questions after you\'ve had a chance to review.'
    },
    {
        cat: 'value',
        title: '"What makes you different from [Competitor]?"',
        body: 'Great question. Three things set us apart: <span class="hl-value">1) Our automation engine</span> handles 3x more workflow types, <span class="hl-value">2) We integrate with 200+ tools</span> out of the box, and <span class="hl-value">3) Our implementation takes days</span>, not months.'
    },
    {
        cat: 'value',
        title: '"Can you prove the ROI?"',
        body: 'Absolutely. Our average customer sees ROI in <span class="hl-value">under 30 days</span>. I can walk you through a specific case study where [Client] saw a <span class="hl-value">40% reduction in costs</span> within the first quarter.'
    },
    {
        cat: 'pricing',
        title: '"That\'s more than we budgeted for"',
        body: 'I understand budget is a factor. Let\'s look at it differently — at <span class="hl-value">$X per user per day</span>, it\'s less than a cup of coffee. And the <span class="hl-value">time savings alone typically cover the cost 3x over</span>. We also offer quarterly billing to spread the investment.'
    },
    {
        cat: 'pricing',
        title: '"Can you offer a discount?"',
        body: 'Our pricing reflects the value we deliver, but I want to make this work for you. <span class="hl-key">If you commit to an annual plan today</span>, I can offer <span class="hl-value">20% off</span>. That brings it down to just $X/month.'
    },
    {
        cat: 'competitor',
        title: '"We\'re happy with our current solution"',
        body: 'That\'s great to hear — it means you already see the value in solving this problem. The reason companies switch to us is for the <span class="hl-value">60% time savings</span> over legacy tools. <span class="hl-cta">Would a side-by-side comparison be worth 15 minutes of your time?</span>'
    },
    {
        cat: 'competitor',
        title: '"[Competitor] is cheaper"',
        body: 'You\'re right that their list price is lower. But when you factor in <span class="hl-warn">implementation costs, ongoing maintenance, and limited integrations</span>, our TCO is actually <span class="hl-value">30% lower over 12 months</span>. Want me to run the numbers for your specific setup?'
    }
];

export const defaultChecklist = [
    'Confirm customer name & company',
    'Identify primary decision maker',
    'Uncover 2+ pain points',
    'Present relevant solution',
    'Address pricing concerns',
    'Propose clear next step',
    'Schedule follow-up',
    'Send recap email',
];

export const rebuttalCategories = ['trust', 'objection', 'value', 'pricing', 'competitor'];
