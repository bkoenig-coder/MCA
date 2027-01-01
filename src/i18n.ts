import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import heritageGame from './locales/heritageGame';
import pagesMisc from './locales/pagesMisc';
import runnerGame from './locales/runnerGame';
import partnersPage from './locales/partnersPage';
import siteUi from './locales/siteUi';

const resources = {
  en: {
    translation: {
      nav: {
        careers: 'Careers',
        home: 'Home',
        about: 'About',
        events: 'Events',
        membership: 'Membership',
        news: 'News',
        gallery: 'Gallery',
        impact: 'Donation',
        contact: 'Contact',
        signIn: 'Sign In',
        signOut: 'Log Out',
        mongolian: 'Mongolian',
        center: 'Center',
        location: 'Vienna • Austria',
        admin: 'Admin',
        member: 'Member',
        heritage: 'Heritage'
      },
      common: {
        locale: 'en-GB',
        back: 'Back',
        loading: 'Loading...',
        register: 'Register Now',
        or: 'or',
        error: {
          signIn: 'Sign-in failed. Please check whether your browser is blocking pop-ups.',
          server: 'Server error: {{status}}',
          checkout: 'No checkout URL received from server',
          unexpected: 'An unexpected error occurred. Please try again.'
        }
      },
      hero: {
        tag: 'Vienna • Austria',
        title: 'The Mongolian Cultural &',
        titleItalic: 'Community Center in Vienna',
        subtitle: 'Welcome to the official platform of the Mongolian Center in Austria. We are a non-governmental organization with the goal of preserving our cultural heritage and fostering strong community connections in Austria. Through this website, you can explore our initiatives, learn about upcoming events, and follow the development of our project.',
        ctaEvents: 'Explore Events',
        ctaImpact: 'Our Mission',
        ctaStory: 'Our Heritage',
        established: 'Founded in'
      },
      pillars: {
        title: 'Strategic Pillars',
        community: {
          title: 'Community Engagement',
          desc: 'Fostering a premier network where Mongolian professionals, students, and local Austrian partners connect and collaborate.'
        },
        arts: {
          title: 'Cultural Diplomacy',
          desc: 'Elevating both traditional and contemporary Mongolian artistry through high-profile, cross-cultural exhibitions in Europe.'
        },
        impact: {
          title: 'Sustainable Impact',
          desc: 'Driving meaningful social change and civic solidarity through targeted philanthropic initiatives in Austria and Mongolia.'
        }
      },
      careers: {
        tag: 'Join us',
        title: 'Careers',
        intro: 'Work or volunteer with the Mongolian Center in Austria and help build bridges between Austria and Mongolia.',
        openRoles: 'Open positions',
        noRoles: 'There are no open positions at the moment.',
        noRolesHint: 'Please check back soon, or introduce yourself through our contact page.',
        openAppTitle: 'Open application',
        openAppText: 'Do not see the right role? Tell us how you would like to contribute.',
        openAppCta: 'Get in touch',
        viewRole: 'View role',
        deadline: 'Apply by',
        apply: 'Apply now',
        back: 'All positions',
        aboutRole: 'About the role',
        requirements: 'Requirements',
        closed: 'This position is no longer open.',
        loadError: 'The positions could not be loaded. Please try again later.',
        form: {
          title: 'Apply for this role',
          name: 'Full name',
          email: 'Email',
          phone: 'Phone (optional)',
          linkedin: 'LinkedIn or portfolio (optional)',
          cv: 'Link to your CV',
          cvHelp: 'Share a link, for example Google Drive, Dropbox or LinkedIn.',
          message: 'Why are you interested?',
          consent: 'I agree that my data is used to process this application.',
          submit: 'Send application',
          sending: 'Sending...',
          successTitle: 'Application sent',
          successText: 'Thank you. We have received your application and will get back to you.',
          error: 'Your application could not be sent. Please try again.'
        }
      },
      collab: {
        tag: 'Partnership',
        titleNormal: 'Let’s build the next chapter ',
        titleItalic: 'together',
        desc: 'We welcome partners, institutions and individuals who share our belief that culture builds lasting bridges between Austria and Mongolia.',
        institutions: { title: 'Institutions', text: 'Embassies, universities and cultural organisations: joint programmes, exchanges and events.' },
        businesses: { title: 'Businesses', text: 'Companies with ties to Austria and Mongolia: networking, visibility and sponsorship.' },
        individuals: { title: 'Individuals', text: 'Students, professionals and volunteers: join our community, our events and our projects.' },
        learnMore: 'Learn more',
        ctaPartner: 'Become a partner',
        ctaMember: 'Join as a member'
      },
      legacy: {
        title: 'A Call for',
        titleItalic: 'Collaboration',
        quote: 'We believe the greatest legacies are built together. We invite innovators, cultural leaders, and organizations to partner with us in forging a dynamic, collaborative bridge between Austria and Mongolia.',
        archery: 'Partnership',
        tradition: 'Unity',
        horsemanship: 'Innovation',
        freedom: 'Future',
        wrestling: 'Exchange',
        strength: 'Growth',
        wisdom: 'Vision',
        heritage: 'Impact'
      },
      highlight: {
        tag: 'Highlight',
        title: 'Cultural Festival:',
        titleItalic: 'Echoes of the Steppe',
        desc: 'Join us for an immersive weekend of Mongolian music, traditional dance, and culinary delights. Experience the rich heritage of Mongolia right here in Vienna.',
        date: 'June 15-17, 2026',
        nextEvent: 'Next Event',
        audience: 'Open to all community members',
        cta: 'View All Events'
      },
      impactCta: {
        title: 'Help us keep our culture alive',
        desc: 'Your time, your skills or your support help us pass on the language, celebrate our festivals and bring people together in Vienna.',
        cta: 'How you can help'
      },
      homeMembership: {
        tag: 'Official Membership',
        titleNormal: 'Become a ',
        titleItalic: 'Member',
        desc: 'Join a growing platform connecting Austria and Mongolia. Gain access to a premium network, exclusive cultural events, and high-level bilateral opportunities.',
        btnApply: 'Become a Member',
        btnExplore: 'Explore Benefits',
        slides: {
          professional: {
            title: 'Professional Community',
            benefit1: 'International network access',
            benefit2: 'Exclusive event invitations',
            benefit3: 'Priority forum registration',
            benefit4: 'Cultural & professional exchange'
          },
          student: {
            title: 'Student Membership',
            benefit1: 'Access to junior network',
            benefit2: 'Mentorship opportunities',
            benefit3: 'Discounted event tickets',
            benefit4: 'Career development support'
          },
          institutional: {
            title: 'Institutional Partner',
            benefit1: 'Brand visibility',
            benefit2: 'Bespoke B2B introductions',
            benefit3: 'Co-hosting opportunities',
            benefit4: 'Strategic advisory access'
          }
        }
      },
      about: {
        tag: 'Our Story',
        story: 'Our Story &',
        mission: 'Vision',
        bridging: 'Our',
        cultures: 'Story',
        founded: 'Established in Vienna, the Mongolian Center in Austria emerged from a strategic vision to cultivate a premier platform for bilateral cultural exchange, diplomatic relations, and socioeconomic solidarity.',
        heritage: 'Our Strategy',
        hubTitle: 'A Center for Bilateral Excellence',
        hubDesc1: 'Operating from the heart of Europe, our non-governmental organization connects Mongolian heritage with European innovation. We support networking, cultural showcases and joint projects.',
        hubDesc2: 'Our portfolio spans executive networking symposiums, contemporary cultural diplomacy events, and academic workshops designed to foster long-term partnerships between Austria and Mongolia.',
        hubDesc3: 'We view culture as the ultimate foundation for mutual trust. By integrating Mongolian traditions with European contexts, we engineer alliances that yield both cultural enrichment and strategic growth.',
        vision: {
          title: 'Our Strategic Vision',
          desc: 'To stand as the definitive bridge connecting Austrian and Mongolian interests—advancing a future built on mutual respect, cultural diversity, and unbreakable strategic partnerships.'
        },
        values: {
          tag: 'Core Principles',
          title: 'Our Values',
          desc: 'Integrity, cultural diplomacy, corporate responsibility, and artistic excellence dictate every strategic initiative we manage.'
        },
        impact: {
          title: 'Our Impact',
          desc: 'Through our donation initiatives, we support meaningful causes both locally in Vienna and across the vast landscapes of Mongolia.'
        },
        team: {
          tag: 'The Leadership',
          title: 'Our Team',
          quote: '"Dedicated professionals committed to the preservation and promotion of Mongolian heritage in Europe."',
          roles: {
            director: 'Co-founder',
            manager: 'Co-founder',
            outreach: 'Community Outreach',
            delger: 'Founder & Managing Director'
          }
        },
        benefitsSection: {
          tag: 'Missions & Benefits',
          title: 'Why join our network?',
          desc: 'Following the framework of global chambers, the Mongolian Center offers unparalleled opportunities to connect, learn, and grow. Our mission is to foster strong bilateral relations between Austria and Mongolia while delivering tangible benefits to our community.',
          items: {
            networking: {
              title: 'Networking & Connections',
              desc: 'Build lasting relationships with Mongolian professionals, cultural ambassadors, and Austrian partners in a high-level networking environment.'
            },
            events: {
              title: 'Exclusive Events',
              desc: 'Gain priority access to our cultural festivals, closed-door workshops, and VIP gatherings before they are released to the public.'
            },
            visibility: {
              title: 'Visibility & Promotion',
              desc: 'Showcase your heritage-aligned projects or business initiatives through our digital platforms and community events.'
            },
            insights: {
              title: 'Cultural Insights',
              desc: 'Receive deep, expert-level insights into Mongolian history, modern developments, and economic relations.'
            },
            advocacy: {
              title: 'Advocacy & Voice',
              desc: 'Add your voice to our collective effort to support the Mongolian diaspora and promote fair, culturally respectful policies.'
            },
            mentorship: {
              title: 'Mentorship',
              desc: 'Connect with established professionals for guidance, career development, and integration support in Central Europe.'
            }
          }
        },
        join: {
          tag: 'Join Our Family',
          title: 'Become a',
          titleItalic: 'Member',
          desc: 'We are always looking for passionate people to join our journey. Let\'s make an impact together!',
          form: {
            name: 'Your Name',
            email: 'Email Address',
            reason: 'Why do you want to join us?',
            submit: 'Apply to Join'
          }
        }
      },
      events: {
        tag: 'Calendar',
        title: 'Our',
        titleItalic: 'Events',
        subtitle: 'From cultural festivals to educational workshops, join us in celebrating and experiencing Mongolian heritage.',
        register: 'Register Now',
        nextUpcoming: 'Next Upcoming Event',
        viewDetails: 'View Details',
        price: 'Price',
        date: 'Date',
        time: 'Time',
        location: 'Location',
        category: 'Category',
        tba: 'TBA',
        vienna: 'Vienna',
        defaultCategory: 'Event',
        bespoke: {
          title: 'Bespoke',
          titleItalic: 'Cultural Experiences',
          desc: 'We offer private cultural consulting and bespoke event planning for organizations and individuals seeking a deeper connection with Mongolian heritage.',
          cta: 'Inquire Privately'
        },
        details: {
          notFound: 'Event not found',
          back: 'Back to Events',
          category: 'Cultural Event',
          date: 'Date',
          time: 'Time',
          location: 'Location',
          included: "What's Included",
          fee: 'Registration Fee',
          cta: 'Secure Your Spot'
        }
      },
      news: {
        tag: 'Journal',
        title: 'Insights &',
        titleItalic: 'Updates',
        subtitle: 'Stay informed about our community activities, cultural insights, and organizational updates.',
        readMore: 'Read More',
        readFull: 'Read Full Story',
        featured: 'Featured',
        update: 'Update',
        noNews: 'No journal entries found at this time.',
        tagline: 'News from the Mongolian community in Austria',
        latest: 'Latest',
        moreNews: 'More news',
        postedOn: 'Posted on',
        ourVoice: 'Our Voice',
        featuredNews: 'Featured News',
        allNews: 'All News',
        readStory: 'Read Story',
        featuredTag: 'Featured',
        featuredEvent: 'Featured Event',
        newsletter: {
          title: 'Stay',
          titleItalic: 'Informed',
          desc: 'Subscribe to our quarterly journal for exclusive insights into the cultural and economic landscape of Austria and Mongolia.',
          placeholder: 'Email Address',
          cta: 'Subscribe',
          success: 'Thank you! You are subscribed to our newsletter.',
          error: 'We could not save your subscription. Please try again later or write to info@mongoliancenter.org.'
        },
        details: {
          back: 'Back to all news',
          notFound: 'This article could not be found.'
        }
      },
      gallery: {
        back: 'Back to the gallery',
        tag: 'Exhibition',
        title: 'Visual',
        titleItalic: 'Heritage',
        subtitle: 'Explore a curated collection of Mongolian art, photography, and traditional crafts.',
        all: 'All Works',
        ourVision: 'Our Vision',
        featuredGallery: 'Featured Gallery',
        allGallery: 'All Gallery',
        viewCapture: 'View',
        painting: 'Painting',
        photography: 'Photography',
        crafts: 'Crafts',
        traditional: 'Traditional',
        contemporary: 'Contemporary',
        crossCultural: 'Cross-Cultural',
        viewArtwork: 'View Artwork',
        by: 'by',
        submission: {
          title: 'Showcase Your',
          titleItalic: 'Vision',
          desc: 'We are always looking for talented artists to feature in our physical and digital exhibitions. Share your work with our international community.',
          cta: 'Submit Portfolio'
        },
        artworks: {
          spirit: { title: 'Spirit of the Steppe', artist: 'Bat-Erdene B.' },
          nomad: { title: "Nomad's Journey", artist: 'Saran G.' },
          vienna: { title: 'Vienna Blue', artist: 'Enkhmaa T.' },
          sky: { title: 'Eternal Sky', artist: 'Ochir P.' },
          gobi: { title: 'Golden Gobi', artist: 'Tsolmon D.' },
          urban: { title: 'Urban Nomad', artist: 'Zorigoo S.' }
        }
      },
      impact: {
        tag: 'Your Support',
        title: 'Make a',
        titleItalic: 'Donation',
        subtitle: 'At our core, we are driven by impact. Through our donation initiatives, we foster a spirit of solidarity, cultural exchange, and social responsibility.',
        totalImpact: 'Total Impact in 2026',
        initiatives: {
          tag: 'Core',
          title: 'Initiatives',
          desc: 'Our work is focused on three strategic pillars that drive sustainable growth and cultural understanding.',
          preservation: 'Cultural Preservation',
          preservationDesc: 'Supporting traditional Mongolian arts, music, and language programs across Europe.',
          bridge: 'Economic Bridge',
          bridgeDesc: 'Facilitating trade and investment opportunities between Austrian and Mongolian enterprises.',
          exchange: 'Educational Exchange',
          exchangeDesc: 'Creating pathways for academic collaboration and student exchange programs.'
        },
        donate: 'Donate Now',
        goal: 'Goal',
        stats: {
          events: 'Cultural Events',
          members: 'Community Members',
          scholarships: 'Scholarships Awarded',
          partnerships: 'Business Partnerships'
        },
        more: {
          tag: 'More ways to help',
          title: 'There are many ways to give',
          desc: 'A donation is only one way. You can also give your time, your skills or your network.',
          w1Title: 'Become a member',
          w1Desc: 'Join the community and support our work all year round.',
          w1Cta: 'See membership',
          w2Title: 'Volunteer or join us',
          w2Desc: 'Share your time and skills at our events and projects.',
          w2Cta: 'View opportunities',
          w3Title: 'Partner with us',
          w3Desc: 'Organisations and businesses can support projects and events together with us.',
          w3Cta: 'Get in touch',
          w4Title: 'Bank transfer',
          w4Desc: 'Prefer to give directly? Write to us and we will send you our bank details.',
          w4Cta: 'Email us',
          explore: 'Learn more'
        },
        trust: {
          tag: 'Accountability',
          title: 'Open about who we are',
          desc: 'We are a registered non-profit association in Vienna. Our registration details, governance and contact information are public.',
          cta: 'Read our governance',
          cta2: 'Imprint',
          cardTitle: 'Registered association',
          nameLabel: 'Name',
          addressLabel: 'Address'
        },
        donation: {
          tag: 'Support Our Mission',
          title1: 'A piece of',
          title2: 'home,',
          title3: 'far from',
          title4: 'home.',
          mainDesc: 'Far from the steppe, our children learn to read the Mongolian script, our elders pass on their songs, and our families gather to celebrate Naadam and Tsagaan Sar. Your gift keeps this community alive in Austria.',
          impactNote: 'Every gift supports Mongolian language classes, cultural celebrations and community gatherings in Austria.',
          taxNote: 'Mongolian Center in Austria is a registered non-profit association (ZVR 1673049268).',
          chooseAmount: 'Choose an Amount',
          oneTime: 'One-time contribution',
          pendingTag: 'In preparation',
          pendingTitle: 'Online donations are on their way',
          pendingText: 'We are setting up the association’s own donation account. Until it is ready, you cannot donate online.',
          pendingAsk: 'Would you like to help in another way, or hear from us when it is ready? Write to us.',
          pendingCta: 'Email us',
          small: 'Provides educational materials for one child.',
          medium: 'Supports a cultural workshop for the community.',
          large: 'Funds the preservation of traditional artifacts.',
          extra: 'Sponsors a major cultural exchange event.',
          customPlaceholder: 'Enter another amount',
          customCta: 'Donate This Amount',
          secure: 'Secure payment via PayPal',
          invalidAmount: 'Please enter a valid amount.',
          successTitle: 'Thank You for Your Support!',
          successDesc: 'Your contribution makes a real difference.',
          gives: 'Your gift helps us',
          g1: 'Teach children the Mongolian language and script',
          g2: 'Celebrate Naadam, Tsagaan Sar and other traditions together',
          g3: 'Keep a welcoming community space open in Vienna',
          giveBtn: 'Give €{{amount}}',
          thanks: 'Баярлалаа. Thank you from all of us.'
        }
      },
      membershipPage: {
        hero: {
          tag: 'Membership',
          titleNormal: 'Become a ',
          titleItalic: 'Member',
          subtitle: 'Join a growing platform connecting Austria and Mongolia through culture, education, business, and international cooperation.',
          btnIndividual: 'Individual Membership',
          btnInstitutional: 'Institutional Membership'
        },
        benefits: {
          tag: 'Value Proposition',
          titleNormal: 'Become a member and ',
          titleItalic: 'benefit',
          titleSuffix: ' from our offerings',
          desc: 'Unlock exclusive opportunities and become part of a premier bilateral network connecting Austria and Mongolia.',
          btnPlans: 'View Plans',
          feature1: {
            title: 'Networking opportunities & events',
            desc: 'Connect with professionals, diplomats, and business leaders through our exclusive forums, cultural evenings, and networking receptions.'
          },
          feature2: {
            title: 'Access to inclusive information',
            desc: 'Stay informed with detailed insights into bilateral relations, cultural developments, and economic opportunities.'
          },
          feature3: {
            title: 'Access to embassy & decision makers',
            desc: 'Direct channels to the Mongolian Embassy in Vienna and high-level political decision makers in both nations.'
          },
          feature4: {
            title: 'Advocacy & Lobbying',
            desc: 'A collective voice representing the interests of the Mongolian-Austrian community in business and cultural spheres.'
          },
          feature5: {
            title: 'And many more...',
            desc: 'From mentorship programs to priority access for collaborative initiatives and community projects.'
          }
        },
        process: {
          titleNormal: 'How to ',
          titleItalic: 'Apply',
          desc: 'Joining the Mongolian Center is a straightforward process designed to ensure our community remains vibrant and engaged.',
          step1: {
            title: 'Submit Application',
            desc: 'Complete our online membership application form with your details and professional background.'
          },
          step2: {
            title: 'Board Review',
            desc: 'Our board reviews applications monthly to ensure alignment with our values and goals.'
          },
          step3: {
            title: 'Welcome aboard!',
            desc: 'Upon approval, you\'ll receive your membership welcome package and access to the network.'
          }
        },
        tiers: {
          titleNormal: 'Membership ',
          titleItalic: 'Tiers',
          desc: 'Choose the level of engagement that best aligns with your goals and organizational structure.',
          annual: 'Annual',
          free: 'Free',
          custom: 'Custom',
          hours: '/ year',
          payLater: 'You can apply now, but please don’t pay yet. We will write to you once the association’s own bank account is open.',
          under25: '/ under 25',
          recommended: 'Recommended',
          student: {
            name: 'Student & Youth',
            desc: 'Completely free annual membership for students and youth under 25.',
            cta: 'Activate Free Membership',
            benefits: [
              'Free event admission (2 times a year)',
              'Access to community events',
              'Student networking sessions',
              'Newsletter updates',
            ]
          },
          professional: {
            name: 'Professional',
            desc: 'For professionals, entrepreneurs, academics, and creatives.',
            cta: 'Apply for Professional',
            benefits: [
              'Full access to professional network',
              'Discounted event tickets',
              'Exclusive networking dinners',
              'Priority registration for forums',
              'Directory listing',
            ]
          },
          institutional: {
            name: 'Institutional',
            desc: 'For companies, universities, embassies, NGOs, and organizations.',
            cta: 'Apply for Institutional',
            benefits: [
              'Up to 5 delegate memberships',
              'Logo placement as partner',
              'Co-hosting opportunities',
              'B2B/B2G matchmaking support',
              'Premium directory profile'
            ]
          }
        },
        partners: {
          tag: 'Trusted By',
          title: 'Our Corporate & Institutional Partners',
          desc: 'Join a distinguished network of organizations committed to fostering bilateral relationships, cultural exchange, and sustainable growth.'
        },
        directory: {
          titleNormal: 'Explore Our ',
          titleItalic: 'Community',
          desc: 'Our members range from students to diplomats, artists to corporate leaders. Browse our directory to see who is already making an impact in the Austria-Mongolia network.',
          cta: 'View Members Directory'
        },
        finalCta: {
          titleNormal: 'Join the Austria–Mongolia ',
          titleItalic: 'Network',
          desc: 'Become part of a platform for cultural exchange, professional collaboration, and international connection.',
          cta: 'Apply for Membership'
        },
        form: {
          signInRequired: 'Sign in Required',
          loginDesc: 'You must be logged in with your Google Account to apply for a {{tier}} membership.',
          signInBtn: 'Sign in with Google',
          backBtn: 'Cancel & Go Back',
          submittedTitle: 'Form Submitted!',
          submittedDesc: 'Thank you for applying. Since memberships must be approved manually by our executive board, your status is now set to Pending Review.',
          submittedStudentTip: 'If you applied for the Student & Youth tier, once approved and active, you can sign up for events for free twice a year!',
          profileBtn: 'Go to Profile',
          tiersBtn: 'Membership Tiers',
          backToMemberships: 'Back to Memberships',
          applyTitle: '{{tier}} Application',
          subtitleText: 'Austria-Mongolia Community Network',
          errAge: 'The Student & Youth tier is strictly for individuals under 25 years old. You are currently {{age}} years old. Please apply for the Professional tier instead.',
          errSubmit: 'Please resolve form issues before submitting.',
          errGeneric: 'Failed to submit application.',
          statusPending: 'Application pending',
          statusApproved: 'Application approved',
          statusRejected: 'Application rejected',
          pendingDesc: 'We have received your application for the {{tier}} membership. Our administration is currently conducting a manual review. You will be notified once complete.',
          approvedDesc: 'Your application for the {{tier}} membership has been approved! Your profile is now successfully updated on the system.',
          rejectedDesc: 'We processed your application for the {{tier}} membership. Unfortunately, it could not be approved at this time. Please contact us for support.',
          appSummary: 'Application Summary',
          requestedTier: 'Requested Tier',
          submittedOn: 'Submitted On',
          applicantName: 'Applicant Name',
          myProfile: 'Go to my Profile',
          browseMemberships: 'Browse Memberships',
          secContact: '1. Contact Information',
          labelFirstName: 'First Name',
          labelLastName: 'Last Name',
          labelEmail: 'Google Email Address (Linked)',
          labelPhone: 'Phone Number',
          labelGender: 'Gender',
          labelDob: 'Date of Birth',
          labelNationality: 'Nationality',
          genderMale: 'Male',
          genderFemale: 'Female',
          genderOther: 'Other',
          genderPreferNotToSay: 'Prefer not to say',
          secCredentials: '2. {{tier}} Credentials',
          labelSchool: 'School / University',
          labelStudentId: 'Student ID Registration Number',
          labelOrgName: 'Organization / Corporate Name',
          labelPosition: 'Current Job Title / Position',
          labelLinkedin: 'LinkedIn / Professional Website URL',
          labelInstName: 'Institution / Corporate Entity Name',
          labelWebsite: 'Official Website Link',
          secMotivation: '3. Motivation Statement',
          labelMotivation: 'Tell us about your interest in Austria-Mongolia cultural or business exchange & motivation to join',
          placeholderMotivation: 'Please elaborate briefly on what value you wish to bring and obtain from the community network.',
          submitBtn: 'Submit Membership Application'
        }
      },
      footer: {
        desc: 'The Mongolian Center in Austria is a non-governmental organization dedicated to bilateral cultural diplomacy, community engagement and the preservation of Mongolian heritage through strong partnerships.',
        navTitle: 'Navigation',
        legalTitle: 'Legal',
        privacy: 'Privacy Policy',
        terms: 'Terms of Service',
        imprint: 'Imprint',
        governance: 'Governance',
        copyright: '© {{year}} Mongolian Center in Austria.',
        vienna: 'Vienna',
        ulaanbaatar: 'Ulaanbaatar'
      },
      contactPage: {
        tag: 'Contact',
        title: 'We would love to',
        titleItalic: 'hear from you',
        intro: 'Questions about events, membership, volunteering or a partnership? Write to us and we will reply as soon as we can.',
        visit: 'Visit us',
        maps: 'Open in Google Maps',
        email: 'Email',
        phone: 'Phone',
        formTitle: 'Send us a message',
        formIntro: 'Fill in the form and your message goes straight to our team.',
        firstName: 'First name',
        lastName: 'Last name',
        yourEmail: 'Email address',
        topic: 'What is it about?',
        message: 'Your message',
        messagePh: 'Tell us how we can help',
        newsletter: 'Also send me the newsletter',
        consent: 'By sending this form you agree that we use your details only to reply to you. See our',
        send: 'Send message',
        sending: 'Sending…',
        success: 'Thank you! Your message has been sent. We will get back to you soon.',
        error: 'Sorry, your message could not be sent. Please try again or write to info@mongoliancenter.org.',
        t1: 'General question',
        t2: 'Membership',
        t3: 'Events',
        t4: 'Volunteering and careers',
        t5: 'Partnerships and sponsorship',
        t6: 'Press and media',
        nameTitle: 'Privacy Policy'
      },
      contact: {
        tag: 'Get in Touch',
        title: 'Partner with',
        titleItalic: 'Us',
        subtitle: 'Looking to collaborate, sponsor an initiative, or explore cultural and economic opportunities? Connect directly with our executive team in Vienna.',
        info: {
          location: 'Headquarters',
          vienna: 'Vienna, Austria',
          hub: 'Cultural & Business Center',
          email: 'Executive Contact',
          phone: 'Direct Line',
          hours: 'Mon-Fri, 10:00 - 18:00',
          quote: '"Bridging markets and cultures through meaningful dialogue and high-value sustainable partnerships."'
        },
        form: {
          title: 'Initiate a Partnership',
          firstName: 'First Name',
          lastName: 'Last Name',
          email: 'Business Email',
          subject: 'Area of Interest',
          message: 'Proposal / Inquiry',
          send: 'Send Inquiry',
          placeholders: {
            firstName: 'John',
            lastName: 'Doe',
            email: 'john@company.com',
            message: 'How can we partner to generate mutual impact?'
          },
          subjects: {
            general: 'General Inquiry',
            investment: 'Investment Opportunities',
            cultural: 'Cultural Partnerships',
            events: 'Event Collaboration'
          }
        },
        success: 'Your inquiry has been received. Our team will contact you shortly.',
        error: 'Failed to submit inquiry. Please try again or contact us directly.'
      },
      cookies: {
        title: 'Cookies',
        description: 'We use cookies to make this site work and to understand how it is used.',
        policy: 'Privacy Policy',
        settings: 'Settings',
        reject: 'Decline',
        accept: 'Accept',
        preferences: 'Data Preferences',
        save: 'Save Preferences',
        essential: 'Essential',
        essentialDesc: 'Required for the site to function securely.',
        analytics: 'Analytics',
        analyticsDesc: 'Helps us understand visitor patterns.',
        marketing: 'Marketing',
        marketingDesc: 'Used for cultural event outreach.'
      },
      marquee: {
        next: 'Next Upcoming Event'
      },
      diorama: {
        ger: {
          label: 'The Ger',
          title: 'The Ger (Yurt)',
          content: 'The traditional Mongolian Ger is a portable, round tent covered with skins or felt. Designed to be easily dismantled and carried on horses or yaks, it is perfectly suited for the nomadic lifestyle of the steppes.'
        },
        play: {
          label: 'Shagai Play',
          title: 'Shagai (Ankle Bone Games)',
          content: 'Children on the steppe often played games using "shagai", the cleaned and polished ankle bones of sheep or goats. These games taught dexterity and were a central part of nomadic culture and fortune-telling.'
        },
        herding: {
          label: 'The Herds',
          title: 'Airag & Herding',
          content: 'Livestock are the lifeblood of the steppe. Mares are milked to produce Airag (fermented mare\'s milk), a staple beverage rich in vitamins that sustained warriors and families alike during long journeys.'
        },
        training: {
          label: 'Three Manly Skills',
          title: 'The Three Manly Skills',
          content: 'Bökh (wrestling), archery, and horse riding are known as the "Three Manly Skills" (Eriin Gurvan Naadam). These martial disciplines were essential for survival and formed the backbone of the Mongol military prowess.'
        },
        naadam: {
          label: 'Naadam Festival',
          title: 'Naadam Festival',
          content: 'Step into the energetic summer festival of the Mongolian steppe. Witness wrestlers engaging in the eagle dance, rapid horse races, skilled archers, and colorful cultural celebrations!'
        },
        imperial: {
          label: 'Imperial Court',
          title: 'The Imperial Court',
          content: 'Step into the sovereign court of the Mongol Empire, a historical model for macro-level integration and international cooperation. Here, the leadership of Chinggis Khan established a framework where diverse nations, cultures, and trade networks could intersect securely under a centralized authority.\n\nGuarded by the highly disciplined imperial escort and overseen by the Nine White Banners of peacetime stability, the court represents a secure environment for high-level diplomacy.'
        },
        nomadic: {
          label: 'Nomadic Life',
          title: 'Nomadic Life',
          content: 'Experience the warm, peaceful rhythm of traditional Mongolian daily life. Families gather around campfires in their ger camps, while herders, playing children, and diverse livestock bring the vibrant steppe village to life.'
        },
        unesco: {
          label: 'UNESCO Heritage Shrine',
          title: 'UNESCO Living Intangible Heritage',
          content: 'The UNESCO Living Heritage Shrine celebrates humanity\'s masterworks preserved by the Mongolian nomad legacy, including the Morin Khuur fiddle, traditional Deel fashion, Naadam sports, and traditional Ger craftsmanship.'
        },
        center: {
          label: 'Nine White Banners',
          description: 'The Spirit of the State',
          title: 'The Nine White Banners',
          content: 'The Nine White Banners (Yisün Tsagaan Süld) represent the spirit of the Mongolian state and its peacetime. Made from the tail hair of white horses, these totems embody the protective genius of Chinggis Khan and the nation\'s enduring sovereignty.'
        },
        loading: 'Loading the Steppe...',
        instructions: 'Drag to rotate • Scroll to zoom'
      }
    }
  },
  de: {
    translation: {
      nav: {
        careers: 'Karriere',
        home: 'Startseite',
        about: 'Über uns',
        events: 'Veranstaltungen',
        membership: 'Mitgliedschaft',
        news: 'Neuigkeiten',
        gallery: 'Galerie',
        impact: 'Spende',
        contact: 'Kontakt',
        signIn: 'Anmelden',
        signOut: 'Abmelden',
        mongolian: 'Mongolisches',
        center: 'Zentrum',
        location: 'Wien • Österreich',
        admin: 'Admin',
        member: 'Mitglied',
        heritage: 'Kulturerbe'
      },
      common: {
        locale: 'de-AT',
        back: 'Zurück',
        loading: 'Wird geladen...',
        register: 'Jetzt anmelden',
        or: 'oder',
        error: {
          signIn: 'Anmeldung fehlgeschlagen. Bitte prüfen Sie, ob Popups blockiert sind.',
          server: 'Serverfehler: {{status}}',
          checkout: 'Keine Checkout-URL vom Server erhalten',
          unexpected: 'Ein unerwarteter Fehler ist aufgetreten. Bitte versuchen Sie es erneut.'
        }
      },
      hero: {
        tag: 'Wien • Österreich',
        title: 'Das Mongolische Kultur- &',
        titleItalic: 'Gemeinschaftszentrum in Wien',
        subtitle: 'Willkommen auf der offiziellen Plattform des Mongolischen Zentrums in Österreich. Wir sind ein gemeinnütziger Verein mit dem Ziel, unser kulturelles Erbe zu bewahren und starke Gemeinschaftsbindungen in Österreich zu fördern. Über diese Website können Sie mehr über unsere Initiativen erfahren, sich über kommende Veranstaltungen informieren und die Entwicklung unseres Projekts verfolgen.',
        ctaEvents: 'Veranstaltungen',
        ctaImpact: 'Unsere Mission',
        ctaStory: 'Unsere Geschichte',
        established: 'Gegründet im Jahr'
      },
      pillars: {
        title: 'Unsere strategischen Säulen',
        community: {
          title: 'Netzwerk & Gemeinschaft',
          desc: 'Aufbau eines erstklassigen Netzwerks, in dem mongolische Fachkräfte, Studierende und österreichische Partner zusammenkommen und zusammenarbeiten.'
        },
        arts: {
          title: 'Kulturdiplomatie',
          desc: 'Förderung traditioneller und zeitgenössischer mongolischer Kunst durch hochkarätige, interkulturelle Ausstellungen in Europa.'
        },
        impact: {
          title: 'Nachhaltige Wirkung',
          desc: 'Förderung von sozialem Wandel und zivilgesellschaftlicher Solidarität durch gezielte gemeinnützige Initiativen in Österreich und der Mongolei.'
        }
      },
      careers: {
        tag: 'Machen Sie mit',
        title: 'Karriere',
        intro: 'Arbeiten Sie oder engagieren Sie sich ehrenamtlich beim Mongolischen Zentrum in Österreich und bauen Sie mit uns Brücken zwischen Österreich und der Mongolei.',
        openRoles: 'Offene Stellen',
        noRoles: 'Derzeit gibt es keine offenen Stellen.',
        noRolesHint: 'Schauen Sie bald wieder vorbei oder stellen Sie sich über unsere Kontaktseite vor.',
        openAppTitle: 'Initiativbewerbung',
        openAppText: 'Keine passende Stelle dabei? Erzählen Sie uns, wie Sie sich einbringen möchten.',
        openAppCta: 'Kontakt aufnehmen',
        viewRole: 'Stelle ansehen',
        deadline: 'Bewerbung bis',
        apply: 'Jetzt bewerben',
        back: 'Alle Stellen',
        aboutRole: 'Über die Stelle',
        requirements: 'Anforderungen',
        closed: 'Diese Stelle ist nicht mehr offen.',
        loadError: 'Die Stellen konnten nicht geladen werden. Bitte versuchen Sie es später erneut.',
        form: {
          title: 'Für diese Stelle bewerben',
          name: 'Vollständiger Name',
          email: 'E-Mail',
          phone: 'Telefon (optional)',
          linkedin: 'LinkedIn oder Portfolio (optional)',
          cv: 'Link zu Ihrem Lebenslauf',
          cvHelp: 'Teilen Sie einen Link, zum Beispiel zu Google Drive, Dropbox oder LinkedIn.',
          message: 'Warum interessieren Sie sich dafür?',
          consent: 'Ich bin einverstanden, dass meine Daten zur Bearbeitung dieser Bewerbung verwendet werden.',
          submit: 'Bewerbung senden',
          sending: 'Wird gesendet…',
          successTitle: 'Bewerbung gesendet',
          successText: 'Danke. Wir haben Ihre Bewerbung erhalten und melden uns bei Ihnen.',
          error: 'Ihre Bewerbung konnte nicht gesendet werden. Bitte versuchen Sie es erneut.'
        }
      },
      collab: {
        tag: 'Partnerschaft',
        titleNormal: 'Gestalten wir das nächste Kapitel ',
        titleItalic: 'gemeinsam',
        desc: 'Wir freuen uns über Partner, Institutionen und Einzelpersonen, die unsere Überzeugung teilen, dass Kultur dauerhafte Brücken zwischen Österreich und der Mongolei baut.',
        institutions: { title: 'Institutionen', text: 'Botschaften, Universitäten und Kulturorganisationen: gemeinsame Programme, Austausch und Veranstaltungen.' },
        businesses: { title: 'Unternehmen', text: 'Unternehmen mit Bezug zu Österreich und der Mongolei: Vernetzung, Sichtbarkeit und Sponsoring.' },
        individuals: { title: 'Einzelpersonen', text: 'Studierende, Fachkräfte und Freiwillige: Werden Sie Teil unserer Gemeinschaft, unserer Veranstaltungen und Projekte.' },
        learnMore: 'Mehr erfahren',
        ctaPartner: 'Partner werden',
        ctaMember: 'Mitglied werden'
      },
      legacy: {
        title: 'Ein Aufruf zur',
        titleItalic: 'Zusammenarbeit',
        quote: 'Wir glauben, dass die größten Vermächtnisse gemeinsam geschaffen werden. Wir laden Innovatoren, Kulturschaffende und Organisationen ein, als Partner mit uns eine dynamische Brücke zwischen Österreich und der Mongolei zu bauen.',
        archery: 'Partnerschaft',
        tradition: 'Einheit',
        horsemanship: 'Innovation',
        freedom: 'Zukunft',
        wrestling: 'Austausch',
        strength: 'Wachstum',
        wisdom: 'Vision',
        heritage: 'Wirkung'
      },
      highlight: {
        tag: 'Highlight',
        title: 'Kulturfestival:',
        titleItalic: 'Echos der Steppe',
        desc: 'Begleiten Sie uns zu einem unvergesslichen Wochenende mit mongolischer Musik, traditionellem Tanz und kulinarischen Köstlichkeiten. Erleben Sie das reiche Erbe der Mongolei direkt hier in Wien.',
        date: '15.–17. Juni 2026',
        nextEvent: 'Nächste Veranstaltung',
        audience: 'Offen für alle Mitglieder der Gemeinschaft',
        cta: 'Alle Veranstaltungen ansehen'
      },
      impactCta: {
        title: 'Halten wir unsere Kultur gemeinsam lebendig',
        desc: 'Mit Ihrer Zeit, Ihrem Können oder Ihrer Unterstützung können wir die Sprache weitergeben, Feste feiern und Menschen in Wien zusammenbringen.',
        cta: 'So können Sie helfen'
      },
      homeMembership: {
        tag: 'Offizielle Mitgliedschaft',
        titleNormal: 'Mitglied ',
        titleItalic: 'werden',
        desc: 'Treten Sie einer wachsenden Plattform bei, die Österreich und die Mongolei verbindet. Erhalten Sie Zugang zu einem erstklassigen Netzwerk, exklusiven kulturellen Veranstaltungen und hochrangigen bilateralen Möglichkeiten.',
        btnApply: 'Mitglied werden',
        btnExplore: 'Vorteile entdecken',
        slides: {
          professional: {
            title: 'Professionelles Netzwerk',
            benefit1: 'Internationaler Netzwerkzugang',
            benefit2: 'Exklusive Einladungen zu Veranstaltungen',
            benefit3: 'Bevorzugte Anmeldung zu Foren',
            benefit4: 'Kultureller & beruflicher Austausch'
          },
          student: {
            title: 'Mitgliedschaft für Studierende',
            benefit1: 'Zugang zum Junior-Netzwerk',
            benefit2: 'Mentoring-Möglichkeiten',
            benefit3: 'Ermäßigte Veranstaltungstickets',
            benefit4: 'Unterstützung bei der Karriereentwicklung'
          },
          institutional: {
            title: 'Institutioneller Partner',
            benefit1: 'Sichtbarkeit Ihrer Marke',
            benefit2: 'Maßgeschneiderte B2B-Kontakte',
            benefit3: 'Möglichkeiten zum Co-Hosting',
            benefit4: 'Strategische Beratung'
          }
        }
      },
      about: {
        tag: 'Unsere Geschichte',
        story: 'Unsere Geschichte &',
        mission: 'Vision',
        bridging: 'Unsere',
        cultures: 'Geschichte',
        founded: 'Gegründet in Wien, entstand das Mongolische Zentrum in Österreich aus der strategischen Vision, eine erstklassige Plattform für bilateralen Kulturaustausch, diplomatische Beziehungen und sozioökonomische Solidarität zu schaffen.',
        heritage: 'Unsere Strategie',
        hubTitle: 'Ein Zentrum für bilaterale Exzellenz',
        hubDesc1: 'Als Organisation im Herzen Europas verbinden wir mongolisches Erbe mit europäischer Innovation. Wir fördern Networking, kulturelle Präsentationen und gemeinsame Vorhaben.',
        hubDesc2: 'Unser Portfolio umfasst Networking-Symposien für Führungskräfte, zeitgenössische Veranstaltungen der Kulturdiplomatie und akademische Workshops, die langfristige Partnerschaften zwischen Österreich und der Mongolei fördern.',
        hubDesc3: 'Wir betrachten Kultur als das ultimative Fundament für gegenseitiges Vertrauen. Durch die Verbindung mongolischer Traditionen mit europäischen Kontexten schaffen wir Allianzen, die kulturelle Bereicherung und strategisches Wachstum fördern.',
        vision: {
          title: 'Unsere strategische Vision',
          desc: 'Die maßgebliche Brücke zwischen österreichischen und mongolischen Interessen zu sein – und eine Zukunft zu fördern, die auf gegenseitigem Respekt, kultureller Vielfalt und unzerbrechlichen strategischen Partnerschaften aufbaut.'
        },
        values: {
          tag: 'Kernprinzipien',
          title: 'Unsere Werte',
          desc: 'Integrität, Kulturdiplomatie, unternehmerische Verantwortung und künstlerische Exzellenz bestimmen jede unserer strategischen Initiativen.'
        },
        impact: {
          title: 'Unsere Wirkung',
          desc: 'Durch unsere Spendeninitiativen unterstützen wir sinnvolle Anliegen sowohl lokal in Wien als auch in den weiten Landschaften der Mongolei.'
        },
        team: {
          tag: 'Die Leitung',
          title: 'Unser Team',
          quote: '"Engagierte Fachleute, die sich für die Bewahrung und Förderung des mongolischen Erbes in Europa einsetzen."',
          roles: {
            director: 'Gründungsmitglied',
            manager: 'Gründungsmitglied',
            outreach: 'Community-Arbeit',
            delger: 'Gründerin & Geschäftsführerin'
          }
        },
        benefitsSection: {
          tag: 'Ziele & Vorteile',
          title: 'Warum unserem Netzwerk beitreten?',
          desc: 'Nach dem Vorbild globaler Kammern bietet das Mongolische Zentrum unvergleichliche Möglichkeiten, sich zu vernetzen, zu lernen und zu wachsen. Unsere Mission ist es, starke bilaterale Beziehungen zwischen Österreich und der Mongolei zu fördern und gleichzeitig unserer Gemeinschaft spürbare Vorteile zu bieten.',
          items: {
            networking: {
              title: 'Netzwerk & Verbindungen',
              desc: 'Bauen Sie dauerhafte Beziehungen zu mongolischen Fachleuten, Kulturbotschaftern und österreichischen Partnern in einem hochkarätigen Netzwerkumfeld auf.'
            },
            events: {
              title: 'Exklusive Veranstaltungen',
              desc: 'Erhalten Sie bevorzugten Zugang zu unseren Kulturfestivals, geschlossenen Workshops und VIP-Treffen, noch bevor diese für die breite Öffentlichkeit freigegeben werden.'
            },
            visibility: {
              title: 'Sichtbarkeit & Werbung',
              desc: 'Präsentieren Sie Ihre kulturell ausgerichteten Projekte oder Geschäftsinitiativen über unsere digitalen Plattformen und Gemeinschaftsveranstaltungen.'
            },
            insights: {
              title: 'Kulturelle Einblicke',
              desc: 'Erhalten Sie fundierte Einblicke auf Expertenniveau in die mongolische Geschichte, moderne Entwicklungen und Wirtschaftsbeziehungen.'
            },
            advocacy: {
              title: 'Interessenvertretung & Stimme',
              desc: 'Bringen Sie Ihre Stimme in unsere gemeinsamen Bemühungen ein, die mongolische Diaspora zu unterstützen und eine gerechte, kulturell respektvolle Politik zu fördern.'
            },
            mentorship: {
              title: 'Mentoring',
              desc: 'Vernetzen Sie sich mit etablierten Fachleuten, um Beratung, Karriereentwicklung und Unterstützung bei der Integration in Mitteleuropa zu erhalten.'
            }
          }
        },
        join: {
          tag: 'Werden Sie Teil unserer Familie',
          title: 'Werden Sie',
          titleItalic: 'Mitglied',
          desc: 'Wir sind immer auf der Suche nach engagierten Menschen, die uns auf unserem Weg begleiten. Lassen Sie uns gemeinsam etwas bewirken!',
          form: {
            name: 'Ihr Name',
            email: 'E-Mail-Adresse',
            reason: 'Warum möchten Sie sich uns anschließen?',
            submit: 'Beitritt beantragen'
          }
        }
      },
      events: {
        tag: 'Kalender',
        title: 'Unsere',
        titleItalic: 'Veranstaltungen',
        subtitle: 'Von Kulturfestivals bis hin zu Bildungs-Workshops – feiern und erleben Sie mit uns das mongolische Erbe.',
        register: 'Jetzt anmelden',
        nextUpcoming: 'Nächste Veranstaltung',
        viewDetails: 'Details anzeigen',
        price: 'Preis',
        date: 'Datum',
        time: 'Uhrzeit',
        location: 'Ort',
        category: 'Kategorie',
        tba: 'Wird noch bekannt gegeben',
        vienna: 'Wien',
        defaultCategory: 'Veranstaltung',
        bespoke: {
          title: 'Maßgeschneiderte',
          titleItalic: 'Kulturerlebnisse',
          desc: 'Wir bieten private Kulturberatung und maßgeschneiderte Veranstaltungsplanung für Organisationen und Einzelpersonen, die eine tiefere Verbindung zum mongolischen Erbe suchen.',
          cta: 'Privat anfragen'
        },
        details: {
          notFound: 'Veranstaltung nicht gefunden',
          back: 'Zurück zu den Veranstaltungen',
          category: 'Kulturveranstaltung',
          date: 'Datum',
          time: 'Uhrzeit',
          location: 'Ort',
          included: 'Was ist enthalten',
          fee: 'Anmeldegebühr',
          cta: 'Sichern Sie sich Ihren Platz'
        }
      },
      news: {
        tag: 'Journal',
        title: 'Einblicke &',
        titleItalic: 'Neuigkeiten',
        subtitle: 'Bleiben Sie über unsere Gemeinschaftsaktivitäten, kulturellen Einblicke und organisatorischen Updates informiert.',
        readMore: 'Weiterlesen',
        readFull: 'Ganze Geschichte lesen',
        featured: 'Hervorgehoben',
        update: 'Aktuelles',
        noNews: 'Derzeit sind keine Beiträge vorhanden.',
        tagline: 'Neuigkeiten aus der mongolischen Gemeinschaft in Österreich',
        latest: 'Neueste',
        moreNews: 'Weitere Neuigkeiten',
        postedOn: 'Veröffentlicht am',
        ourVoice: 'Unsere Stimme',
        featuredNews: 'Ausgewählte Neuigkeiten',
        allNews: 'Alle Neuigkeiten',
        readStory: 'Artikel lesen',
        featuredTag: 'Ausgewählt',
        featuredEvent: 'Ausgewählte Veranstaltung',
        newsletter: {
          title: 'Bleiben Sie',
          titleItalic: 'informiert',
          desc: 'Abonnieren Sie unser vierteljährliches Journal für exklusive Einblicke in die kulturelle und wirtschaftliche Landschaft Österreichs und der Mongolei.',
          placeholder: 'E-Mail-Adresse',
          cta: 'Abonnieren',
          success: 'Danke! Sie haben unseren Newsletter abonniert.',
          error: 'Ihre Anmeldung konnte nicht gespeichert werden. Bitte versuchen Sie es später erneut oder schreiben Sie an info@mongoliancenter.org.'
        },
        details: {
          back: 'Zurück zu allen Neuigkeiten',
          notFound: 'Dieser Artikel wurde nicht gefunden.'
        }
      },
      gallery: {
        back: 'Zurück zur Galerie',
        tag: 'Ausstellung',
        title: 'Visuelles',
        titleItalic: 'Erbe',
        subtitle: 'Entdecken Sie eine kuratierte Sammlung mongolischer Kunst, Fotografie und traditionellem Handwerk.',
        all: 'Alle Werke',
        ourVision: 'Unsere Vision',
        featuredGallery: 'Ausgewählte Galerie',
        allGallery: 'Alle Galerien',
        viewCapture: 'Aufnahme ansehen',
        painting: 'Malerei',
        photography: 'Fotografie',
        crafts: 'Handwerk',
        traditional: 'Traditionell',
        contemporary: 'Zeitgenössisch',
        crossCultural: 'Interkulturell',
        viewArtwork: 'Kunstwerk ansehen',
        by: 'von',
        submission: {
          title: 'Präsentieren Sie Ihre',
          titleItalic: 'Vision',
          desc: 'Wir suchen laufend talentierte Künstlerinnen und Künstler für unsere physischen und digitalen Ausstellungen. Teilen Sie Ihre Arbeit mit unserer internationalen Gemeinschaft.',
          cta: 'Portfolio einreichen'
        },
        artworks: {
          spirit: { title: 'Geist der Steppe', artist: 'Bat-Erdene B.' },
          nomad: { title: 'Reise des Nomaden', artist: 'Saran G.' },
          vienna: { title: 'Wiener Blau', artist: 'Enkhmaa T.' },
          sky: { title: 'Ewiger Himmel', artist: 'Ochir P.' },
          gobi: { title: 'Goldene Gobi', artist: 'Tsolmon D.' },
          urban: { title: 'Urbaner Nomade', artist: 'Zorigoo S.' }
        }
      },
      impact: {
        tag: 'Ihre Unterstützung',
        title: 'Machen Sie eine',
        titleItalic: 'Spende',
        subtitle: 'Im Kern sind wir von Wirkung getrieben. Durch unsere Spendeninitiativen fördern wir einen Geist der Solidarität, des kulturellen Austauschs und der sozialen Verantwortung.',
        totalImpact: 'Gesamtwirkung im Jahr 2026',
        initiatives: {
          tag: 'Zentrale',
          title: 'Initiativen',
          desc: 'Unsere Arbeit konzentriert sich auf drei strategische Säulen, die nachhaltiges Wachstum und kulturelles Verständnis fördern.',
          preservation: 'Kulturelle Bewahrung',
          preservationDesc: 'Unterstützung traditioneller mongolischer Kunst-, Musik- und Sprachprogramme in ganz Europa.',
          bridge: 'Wirtschaftliche Brücke',
          bridgeDesc: 'Erleichterung von Handels- und Investitionsmöglichkeiten zwischen österreichischen und mongolischen Unternehmen.',
          exchange: 'Bildungsaustausch',
          exchangeDesc: 'Schaffung von Wegen für akademische Zusammenarbeit und Austauschprogramme für Studierende.'
        },
        donate: 'Jetzt spenden',
        goal: 'Ziel',
        stats: {
          events: 'Kulturveranstaltungen',
          members: 'Community-Mitglieder',
          scholarships: 'Vergebene Stipendien',
          partnerships: 'Geschäftspartnerschaften'
        },
        more: {
          tag: 'Weitere Möglichkeiten zu helfen',
          title: 'Es gibt viele Wege zu helfen',
          desc: 'Eine Spende ist nur eine Möglichkeit. Sie können auch Ihre Zeit, Ihre Fähigkeiten oder Ihr Netzwerk einbringen.',
          w1Title: 'Mitglied werden',
          w1Desc: 'Werden Sie Teil der Gemeinschaft und unterstützen Sie unsere Arbeit das ganze Jahr über.',
          w1Cta: 'Zur Mitgliedschaft',
          w2Title: 'Mithelfen oder mitarbeiten',
          w2Desc: 'Bringen Sie Ihre Zeit und Fähigkeiten bei unseren Veranstaltungen und Projekten ein.',
          w2Cta: 'Möglichkeiten ansehen',
          w3Title: 'Partner werden',
          w3Desc: 'Organisationen und Unternehmen können Projekte und Veranstaltungen gemeinsam mit uns unterstützen.',
          w3Cta: 'Kontakt aufnehmen',
          w4Title: 'Banküberweisung',
          w4Desc: 'Sie möchten direkt spenden? Schreiben Sie uns, wir senden Ihnen gerne unsere Bankdaten.',
          w4Cta: 'E-Mail schreiben',
          explore: 'Mehr erfahren'
        },
        trust: {
          tag: 'Rechenschaft',
          title: 'Offen darüber, wer wir sind',
          desc: 'Wir sind ein eingetragener gemeinnütziger Verein in Wien. Unsere Registerdaten, Organisationsstruktur und Kontaktdaten sind öffentlich.',
          cta: 'Zur Governance',
          cta2: 'Impressum',
          cardTitle: 'Eingetragener Verein',
          nameLabel: 'Name',
          addressLabel: 'Adresse'
        },
        donation: {
          tag: 'Unterstützen Sie unsere Mission',
          title1: 'Ein Stück',
          title2: 'Heimat,',
          title3: 'weit weg von',
          title4: 'zu Hause.',
          mainDesc: 'Fern der Steppe lernen unsere Kinder die mongolische Schrift, unsere Älteren geben ihre Lieder weiter, und unsere Familien feiern gemeinsam Naadam und Tsagaan Sar. Ihre Spende hält diese Gemeinschaft in Österreich lebendig.',
          impactNote: 'Jede Spende unterstützt mongolischen Sprachunterricht, kulturelle Feste und Begegnungen in Österreich.',
          taxNote: 'Das Mongolische Zentrum in Österreich ist ein eingetragener gemeinnütziger Verein (ZVR 1673049268).',
          chooseAmount: 'Wählen Sie einen Betrag',
          oneTime: 'Einmalige Spende',
          pendingTag: 'In Vorbereitung',
          pendingTitle: 'Online-Spenden sind bald möglich',
          pendingText: 'Wir richten gerade das eigene Spendenkonto des Vereins ein. Bis es fertig ist, können Sie nicht online spenden.',
          pendingAsk: 'Möchten Sie auf andere Weise helfen oder erfahren, wann es so weit ist? Schreiben Sie uns.',
          pendingCta: 'E-Mail schreiben',
          small: 'Stellt Lehrmaterialien für ein Kind bereit.',
          medium: 'Unterstützt einen Kulturworkshop für die Gemeinschaft.',
          large: 'Finanziert die Bewahrung traditioneller Artefakte.',
          extra: 'Ermöglicht eine große kulturelle Austauschveranstaltung.',
          customPlaceholder: 'Anderen Betrag eingeben',
          customCta: 'Diesen Betrag spenden',
          secure: 'Sichere Zahlung über PayPal',
          invalidAmount: 'Bitte geben Sie einen gültigen Betrag ein.',
          successTitle: 'Vielen Dank für Ihre Unterstützung!',
          successDesc: 'Ihr Beitrag macht einen echten Unterschied.',
          gives: 'Ihre Spende hilft uns',
          g1: 'Kindern die mongolische Sprache und Schrift beizubringen',
          g2: 'Naadam, Tsagaan Sar und andere Traditionen gemeinsam zu feiern',
          g3: 'Einen einladenden Treffpunkt in Wien offen zu halten',
          giveBtn: '€{{amount}} spenden',
          thanks: 'Баярлалаа. Danke von uns allen.'
        }
      },
      footer: {
        desc: 'Das Mongolische Zentrum in Österreich ist ein Verein, der sich der bilateralen Kulturdiplomatie, dem Engagement für die Gemeinschaft und der Bewahrung des mongolischen Erbes durch starke Partnerschaften widmet.',
        navTitle: 'Navigation',
        legalTitle: 'Rechtliches',
        privacy: 'Datenschutzerklärung',
        terms: 'Nutzungsbedingungen',
        imprint: 'Impressum',
        governance: 'Governance',
        copyright: '© {{year}} Mongolisches Zentrum in Österreich.',
        vienna: 'Wien',
        ulaanbaatar: 'Ulaanbaatar'
      },
      contactPage: {
        tag: 'Kontakt',
        title: 'Wir freuen uns',
        titleItalic: 'auf Ihre Nachricht',
        intro: 'Fragen zu Veranstaltungen, Mitgliedschaft, ehrenamtlicher Mitarbeit oder einer Partnerschaft? Schreiben Sie uns, wir antworten so bald wie möglich.',
        visit: 'Besuchen Sie uns',
        maps: 'In Google Maps öffnen',
        email: 'E-Mail',
        phone: 'Telefon',
        formTitle: 'Schreiben Sie uns',
        formIntro: 'Füllen Sie das Formular aus, Ihre Nachricht geht direkt an unser Team.',
        firstName: 'Vorname',
        lastName: 'Nachname',
        yourEmail: 'E-Mail-Adresse',
        topic: 'Worum geht es?',
        message: 'Ihre Nachricht',
        messagePh: 'Wie können wir helfen?',
        newsletter: 'Senden Sie mir auch den Newsletter',
        consent: 'Mit dem Absenden stimmen Sie zu, dass wir Ihre Angaben nur zur Beantwortung verwenden. Siehe unsere',
        send: 'Nachricht senden',
        sending: 'Wird gesendet…',
        success: 'Vielen Dank! Ihre Nachricht wurde gesendet. Wir melden uns bald bei Ihnen.',
        error: 'Leider konnte Ihre Nachricht nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie an info@mongoliancenter.org.',
        t1: 'Allgemeine Frage',
        t2: 'Mitgliedschaft',
        t3: 'Veranstaltungen',
        t4: 'Ehrenamt und Karriere',
        t5: 'Partnerschaften und Sponsoring',
        t6: 'Presse und Medien',
        nameTitle: 'Datenschutzerklärung'
      },
      contact: {
        tag: 'Kontakt aufnehmen',
        title: 'Partner',
        titleItalic: 'werden',
        subtitle: 'Möchten Sie zusammenarbeiten, eine Initiative sponsern oder kulturelle und wirtschaftliche Möglichkeiten ausloten? Nehmen Sie direkt Kontakt mit unserem Führungsteam in Wien auf.',
        info: {
          location: 'Hauptsitz',
          vienna: 'Wien, Österreich',
          hub: 'Kultur- & Geschäftszentrum',
          email: 'Kontakt zur Leitung',
          phone: 'Direktwahl',
          hours: 'Mo-Fr, 10:00 - 18:00',
          quote: '"Brückenbau zwischen Märkten und Kulturen durch bedeutungsvollen Dialog und hochwertige, nachhaltige Partnerschaften."'
        },
        form: {
          title: 'Partnerschaft initiieren',
          firstName: 'Vorname',
          lastName: 'Nachname',
          email: 'Geschäftliche E-Mail',
          subject: 'Interessengebiet',
          message: 'Vorschlag / Anfrage',
          send: 'Anfrage senden',
          placeholders: {
            firstName: 'Max',
            lastName: 'Mustermann',
            email: 'max@unternehmen.at',
            message: 'Wie können wir zusammenarbeiten, um gemeinsam Wirkung zu erzielen?'
          },
          subjects: {
            general: 'Allgemeine Anfrage',
            investment: 'Investitionsmöglichkeiten',
            cultural: 'Kulturelle Partnerschaften',
            events: 'Zusammenarbeit bei Veranstaltungen'
          }
        },
        success: 'Ihre Anfrage ist bei uns eingegangen. Unser Team wird sich in Kürze bei Ihnen melden.',
        error: 'Fehler beim Senden der Anfrage. Bitte versuchen Sie es erneut oder kontaktieren Sie uns direkt.'
      },
      cookies: {
        title: 'Cookies',
        description: 'Wir verwenden Cookies, damit die Website funktioniert und um zu verstehen, wie sie genutzt wird.',
        policy: 'Datenschutzerklärung',
        settings: 'Einstellungen',
        reject: 'Ablehnen',
        accept: 'Akzeptieren',
        preferences: 'Dateneinstellungen',
        save: 'Einstellungen speichern',
        essential: 'Essenziell',
        essentialDesc: 'Erforderlich für das sichere Funktionieren der Website.',
        analytics: 'Analyse',
        analyticsDesc: 'Hilft uns, Besuchermuster zu verstehen.',
        marketing: 'Marketing',
        marketingDesc: 'Wird zur Bewerbung kultureller Veranstaltungen verwendet.'
      },
      membershipPage: {
        hero: {
          tag: 'Mitgliedschaft',
          titleNormal: 'Werden Sie ',
          titleItalic: 'Mitglied',
          subtitle: 'Schließen Sie sich einer wachsenden Plattform an, die Österreich und die Mongolei durch Kultur, Bildung, Wirtschaft und internationale Zusammenarbeit verbindet.',
          btnIndividual: 'Einzelmitgliedschaft',
          btnInstitutional: 'Institutionelle Mitgliedschaft'
        },
        benefits: {
          tag: 'Ihre Vorteile',
          titleNormal: 'Werden Sie Mitglied und ',
          titleItalic: 'profitieren Sie',
          titleSuffix: ' von unseren Angeboten',
          desc: 'Nutzen Sie exklusive Möglichkeiten und werden Sie Teil eines erstklassigen bilateralen Netzwerks, das Österreich und die Mongolei verbindet.',
          btnPlans: 'Tarife ansehen',
          feature1: {
            title: 'Netzwerkmöglichkeiten & Veranstaltungen',
            desc: 'Vernetzen Sie sich mit Fachleuten, Diplomaten und Wirtschaftsführern bei unseren exklusiven Foren, Kulturabenden und Netzwerkempfängen.'
          },
          feature2: {
            title: 'Zugang zu umfassenden Informationen',
            desc: 'Bleiben Sie informiert mit detaillierten Einblicken in bilaterale Beziehungen, kulturelle Entwicklungen und wirtschaftliche Möglichkeiten.'
          },
          feature3: {
            title: 'Kontakt zu Botschaft & Entscheidungsträgern',
            desc: 'Direkte Kanäle zur mongolischen Botschaft in Wien und zu hochrangigen politischen Entscheidungsträgern in beiden Ländern.'
          },
          feature4: {
            title: 'Interessenvertretung & Lobbying',
            desc: 'Eine gemeinsame Stimme, die die Interessen der mongolisch-österreichischen Gemeinschaft in Wirtschaft und Kultur vertritt.'
          },
          feature5: {
            title: 'Und vieles mehr...',
            desc: 'Von Mentoring-Programmen bis hin zum bevorzugten Zugang zu gemeinsamen Initiativen und Gemeinschaftsprojekten.'
          }
        },
        process: {
          titleNormal: 'So bewerben ',
          titleItalic: 'Sie sich',
          desc: 'Der Beitritt zum Mongolischen Zentrum ist ein einfacher Prozess, der sicherstellt, dass unsere Gemeinschaft dynamisch und engagiert bleibt.',
          step1: {
            title: 'Bewerbung einreichen',
            desc: 'Füllen Sie unser Online-Mitgliedschaftsformular mit Ihren Angaben und Ihrem beruflichen Hintergrund aus.'
          },
          step2: {
            title: 'Prüfung durch den Vorstand',
            desc: 'Unser Vorstand prüft die Bewerbungen monatlich, um die Übereinstimmung mit unseren Werten und Zielen sicherzustellen.'
          },
          step3: {
            title: 'Willkommen an Bord!',
            desc: 'Nach der Genehmigung erhalten Sie Ihr Begrüßungspaket und Zugang zu unserem Netzwerk.'
          }
        },
        tiers: {
          titleNormal: 'Mitgliedschafts',
          titleItalic: 'stufen',
          desc: 'Wählen Sie die Stufe des Engagements, die am besten zu Ihren Zielen und Ihrer Organisationsstruktur passt.',
          annual: 'Jährlich',
          free: 'Kostenlos',
          custom: 'Individuell',
          hours: '/ Jahr',
          payLater: 'Sie können sich jetzt bewerben, bitte zahlen Sie aber noch nichts. Wir schreiben Ihnen, sobald das eigene Bankkonto des Vereins eröffnet ist.',
          under25: '/ unter 25',
          recommended: 'Empfohlen',
          student: {
            name: 'Studierende & Jugend',
            desc: 'Völlig kostenlose Jahresmitgliedschaft für Studierende und Jugendliche unter 25 Jahren.',
            cta: 'Kostenlose Mitgliedschaft aktivieren',
            benefits: [
              'Freier Eintritt zu Veranstaltungen (2-mal im Jahr)',
              'Zugang zu Gemeinschaftsveranstaltungen',
              'Netzwerktreffen für Studierende',
              'Newsletter-Updates',
            ]
          },
          professional: {
            name: 'Fachleute',
            desc: 'Für Fachkräfte, Unternehmerinnen und Unternehmer, Akademikerinnen und Akademiker sowie Kreative.',
            cta: 'Als Fachkraft bewerben',
            benefits: [
              'Vollständiger Zugang zum professionellen Netzwerk',
              'Ermäßigte Eintrittskarten',
              'Exklusive Networking-Dinner',
              'Bevorzugte Anmeldung zu Foren',
              'Eintragung im Mitgliederverzeichnis',
            ]
          },
          institutional: {
            name: 'Institutionell',
            desc: 'Für Unternehmen, Universitäten, Botschaften, NGOs und Organisationen.',
            cta: 'Als Institution bewerben',
            benefits: [
              'Bis zu 5 Delegierten-Mitgliedschaften',
              'Logo-Platzierung als Partner',
              'Co-Hosting-Möglichkeiten',
              'Unterstützung bei B2B/B2G-Matchmaking',
              'Premium-Profil im Verzeichnis'
            ]
          }
        },
        partners: {
          tag: 'Unsere Partner',
          title: 'Unsere Unternehmens- & Institutionspartner',
          desc: 'Schließen Sie sich einem bedeutenden Netzwerk von Organisationen an, das sich für bilaterale Beziehungen, Kulturaustausch und nachhaltiges Wachstum einsetzt.'
        },
        directory: {
          titleNormal: 'Erkunden Sie unsere ',
          titleItalic: 'Gemeinschaft',
          desc: 'Unsere Mitglieder reichen von Studierenden über Diplomaten und Künstler bis hin zu Unternehmensleitern. Durchstöbern Sie unser Verzeichnis, um zu sehen, wer im Österreich-Mongolei-Netzwerk bereits aktiv ist.',
          cta: 'Mitgliederverzeichnis ansehen'
        },
        finalCta: {
          titleNormal: 'Treten Sie dem Österreich–Mongolei ',
          titleItalic: 'Netzwerk bei',
          desc: 'Werden Sie Teil einer Plattform für kulturellen Austausch, berufliche Zusammenarbeit und internationale Verbindungen.',
          cta: 'Mitgliedschaft beantragen'
        },
        form: {
          signInRequired: 'Anmeldung erforderlich',
          loginDesc: 'Sie müssen mit Ihrem Google-Konto angemeldet sein, um eine {{tier}}-Mitgliedschaft zu beantragen.',
          signInBtn: 'Mit Google anmelden',
          backBtn: 'Abbrechen und zurück',
          submittedTitle: 'Formular übermittelt!',
          submittedDesc: 'Vielen Dank für Ihre Bewerbung. Da Mitgliedschaften von unserem Vorstand manuell genehmigt werden müssen, steht Ihr Status nun auf „Ausstehende Prüfung“.',
          submittedStudentTip: 'Wenn Sie sich für die Stufe „Studierende & Jugend“ beworben haben, können Sie sich nach der Genehmigung und Aktivierung zweimal im Jahr kostenlos für Veranstaltungen anmelden!',
          profileBtn: 'Zum Profil',
          tiersBtn: 'Mitgliedschaftsstufen',
          backToMemberships: 'Zurück zu Mitgliedschaften',
          applyTitle: '{{tier}}-Bewerbung',
          subtitleText: 'Österreich-Mongolei Community-Netzwerk',
          errAge: 'Die Stufe „Studierende & Jugend“ ist ausschließlich Personen unter 25 Jahren vorbehalten. Sie sind derzeit {{age}} Jahre alt. Bitte bewerben Sie sich stattdessen für die Stufe „Fachleute“.',
          errSubmit: 'Bitte beheben Sie die Formularfehler, bevor Sie das Formular absenden.',
          errGeneric: 'Fehler beim Senden der Bewerbung.',
          statusPending: 'Bewerbung ausstehend',
          statusApproved: 'Bewerbung genehmigt',
          statusRejected: 'Bewerbung abgelehnt',
          pendingDesc: 'Wir haben Ihre Bewerbung für die {{tier}}-Mitgliedschaft erhalten. Unser Team führt derzeit eine manuelle Prüfung durch. Sie werden benachrichtigt, sobald diese abgeschlossen ist.',
          approvedDesc: 'Ihre Bewerbung für die {{tier}}-Mitgliedschaft wurde genehmigt! Ihr Profil wurde nun erfolgreich im System aktualisiert.',
          rejectedDesc: 'Wir haben Ihre Bewerbung für die {{tier}}-Mitgliedschaft bearbeitet. Leider konnte sie zu diesem Zeitpunkt nicht genehmigt werden. Bei Fragen kontaktieren Sie uns bitte.',
          appSummary: 'Zusammenfassung der Bewerbung',
          requestedTier: 'Beantragte Stufe',
          submittedOn: 'Eingereicht am',
          applicantName: 'Name der antragstellenden Person',
          myProfile: 'Zu meinem Profil',
          browseMemberships: 'Mitgliedschaften ansehen',
          secContact: '1. Kontaktinformationen',
          labelFirstName: 'Vorname',
          labelLastName: 'Nachname',
          labelEmail: 'Google-E-Mail-Adresse (verknüpft)',
          labelPhone: 'Telefonnummer',
          labelGender: 'Geschlecht',
          labelDob: 'Geburtsdatum',
          labelNationality: 'Staatsangehörigkeit',
          genderMale: 'Männlich',
          genderFemale: 'Weiblich',
          genderOther: 'Andere',
          genderPreferNotToSay: 'Keine Angabe',
          secCredentials: '2. Angaben zur {{tier}}-Mitgliedschaft',
          labelSchool: 'Schule / Universität',
          labelStudentId: 'Matrikelnummer',
          labelOrgName: 'Name des Unternehmens / der Organisation',
          labelPosition: 'Aktuelle Berufsbezeichnung / Position',
          labelLinkedin: 'LinkedIn-Profil oder berufliche Website',
          labelInstName: 'Name der Institution / des Unternehmens',
          labelWebsite: 'Offizielle Website',
          secMotivation: '3. Motivationsschreiben',
          labelMotivation: 'Erzählen Sie uns von Ihrem Interesse am kulturellen oder geschäftlichen Austausch zwischen Österreich und der Mongolei sowie Ihrer Motivation für den Beitritt',
          placeholderMotivation: 'Bitte erläutern Sie kurz, welchen Mehrwert Sie einbringen möchten und was Sie von der Gemeinschaft erwarten.',
          submitBtn: 'Mitgliedschaftsbewerbung einreichen'
        }
      },
      marquee: {
        next: 'Nächste Veranstaltung'
      },
      diorama: {
        ger: {
          label: 'Die Ger',
          title: 'Die Ger (Jurte)',
          content: 'Die traditionelle mongolische Ger ist ein tragbares, rundes Zelt, das mit Häuten oder Filz bedeckt ist. Sie lässt sich leicht abbauen und auf Pferden oder Yaks transportieren und ist somit perfekt an das nomadische Leben in der Steppe angepasst.'
        },
        play: {
          label: 'Shagai-Spiel',
          title: 'Shagai (Knöchelspiele)',
          content: 'Kinder in der Steppe spielten oft Spiele mit „Shagai“, den gereinigten und polierten Knöchelknochen von Schafen oder Ziegen. Diese Spiele schulten die Geschicklichkeit und waren ein zentraler Bestandteil der Nomadenkultur und der Wahrsagerei.'
        },
        herding: {
          label: 'Die Herden',
          title: 'Airag & Viehhaltung',
          content: 'Vieh ist das Lebenselixier der Steppe. Stuten werden gemolken, um Airag (vergorene Stutenmilch) herzustellen, ein vitaminreiches Grundnahrungsmittel, das Krieger und Familien auf langen Reisen stärkte.'
        },
        training: {
          label: 'Drei männliche Fähigkeiten',
          title: 'Die drei männlichen Fähigkeiten',
          content: 'Bökh (Ringen), Bogenschießen und Reiten werden als die „Drei Männlichen Fähigkeiten“ (Eriin Gurvan Naadam) bezeichnet. Diese Kampfkünste waren überlebenswichtig und bildeten das Rückgrat der mongolischen Militärmacht.'
        },
        naadam: {
          label: 'Naadam-Festival',
          title: 'Naadam-Festival',
          content: 'Erleben Sie das energiegeladene Sommerfest der mongolischen Steppe. Sehen Sie Ringer beim Adlertanz, rasante Pferderennen, geschickte Bogenschützen und farbenfrohe kulturelle Feiern!'
        },
        imperial: {
          label: 'Kaiserlicher Hof',
          title: 'Der Kaiserliche Hof',
          content: 'Treten Sie ein in den souveränen Hof des Mongolenreiches, ein historisches Vorbild für Integration auf übergeordneter Ebene und internationale Zusammenarbeit. Hier schuf die Führung von Dschingis Khan einen Rahmen, in dem sich verschiedene Nationen, Kulturen und Handelsnetzwerke unter einer zentralen Autorität sicher begegnen konnten.\n\nBewacht von der hochdisziplinierten kaiserlichen Eskorte und beaufsichtigt von den Neun Weißen Bannern des Friedens und der Stabilität, stellt der Hof ein sicheres Umfeld für hochrangige Diplomatie dar.'
        },
        nomadic: {
          label: 'Nomadenleben',
          title: 'Nomadenleben',
          content: 'Erleben Sie den warmen, friedlichen Rhythmus des traditionellen mongolischen Alltags. Familien versammeln sich um Lagerfeuer in ihren Ger-Lagern, während Hirten, spielende Kinder und verschiedenes Vieh das lebendige Steppendorf zum Leben erwecken.'
        },
        unesco: {
          label: 'UNESCO-Kulturerbe-Schrein',
          title: 'Lebendiges immaterielles UNESCO-Kulturerbe',
          content: 'Der Schrein des lebendigen UNESCO-Erbes würdigt die Meisterwerke der Menschheit, die das Erbe der mongolischen Nomaden bewahrt, darunter die Pferdekopfgeige Morin Khuur, die traditionelle Deel-Kleidung, die Naadam-Sportarten und das traditionelle Ger-Handwerk.'
        },
        center: {
          label: 'Neun Weiße Banner',
          description: 'Der Geist des Staates',
          title: 'Die Neun Weißen Banner',
          content: 'Die Neun Weißen Banner (Yisün Tsagaan Süld) repräsentieren den Geist des mongolischen Staates und seines Friedens. Hergestellt aus dem Schweifhaar weißer Pferde, verkörpern diese Totems das schützende Genie von Dschingis Khan und die dauerhafte Souveränität der Nation.'
        },
        loading: 'Die Steppe wird geladen ...',
        instructions: 'Ziehen zum Drehen • Scrollen zum Zoomen'
      }
    }
  },
  mn: {
    translation: {
      nav: {
        careers: 'Ажлын байр',
        home: 'Нүүр',
        about: 'Бидний тухай',
        events: 'Арга хэмжээ',
        membership: 'Гишүүнчлэл',
        news: 'Мэдээ',
        gallery: 'Галлерей',
        impact: 'Хандив',
        contact: 'Холбоо барих',
        signIn: 'Нэвтрэх',
        signOut: 'Гарах',
        mongolian: 'Монгол',
        center: 'Төв',
        location: 'Вена • Австри',
        admin: 'Админ',
        member: 'Гишүүн',
        heritage: 'Соёлын өв'
      },
      common: {
        locale: 'mn-MN',
        back: 'Буцах',
        loading: 'Уншиж байна...',
        register: 'Бүртгүүлэх',
        or: 'эсвэл',
        error: {
          signIn: 'Нэвтэрч чадсангүй. Поп-ап хаагдсан эсэхийг шалгана уу.',
          server: 'Серверийн алдаа: {{status}}',
          checkout: 'Төлбөрийн холбоос хүлээн авсангүй',
          unexpected: 'Гэнэтийн алдаа гарлаа. Дахин оролдоно уу.'
        }
      },
      hero: {
        tag: 'Вена • Австри',
        title: 'Вена дахь Монгол соёл,',
        titleItalic: 'олон нийтийн төв',
        subtitle: 'Австри дахь Монголын Төвийн албан ёсны платформд тавтай морилно уу. Бид соёлын өвөө хадгалан хамгаалах, Австри дахь монгол хамт олны холбоо, эв нэгдлийг бэхжүүлэх зорилготой төрийн бус байгууллага юм. Энэ вэбсайтаар дамжуулан та манай санаачилгуудтай танилцаж, удахгүй болох арга хэмжээний мэдээлэл авч, төслийн хөгжлийг дагаж болно.',
        ctaEvents: 'Арга хэмжээнүүд',
        ctaImpact: 'Бидний зорилго',
        ctaStory: 'Бидний түүх',
        established: 'Үүсгэн байгуулагдсан он'
      },
      pillars: {
        title: 'Стратегийн тулгуур',
        community: {
          title: 'Олон нийтийн хамтын ажиллагаа',
          desc: 'Монголын мэргэжилтнүүд, оюутан залуус болон Австри улс дахь түншүүдийг холбосон дээд зэрэглэлийн сүлжээг бүтээн байгуулах.'
        },
        arts: {
          title: 'Соёлын дипломат харилцаа',
          desc: 'Монголын уламжлалт болон орчин үеийн урлагийг Европ дахь өндөр зэрэглэлийн, олон улсын үзэсгэлэнгээр дамжуулан сурталчлах.'
        },
        impact: {
          title: 'Тогтвортой нөлөөлөл',
          desc: 'Австри болон Монгол улсад чиглэсэн зорилтот сайн үйлсийн санаачилгуудаар дамжуулан нийгмийн бодит өөрчлөлтийг хөтлөх.'
        }
      },
      careers: {
        tag: 'Бидэнтэй нэгдээрэй',
        title: 'Ажлын байр',
        intro: 'Австри дахь Монголын Төвд ажиллаж эсвэл сайн дураар оролцож, Австри, Монгол хоёр орны хоорондын гүүрийг хамтдаа бүтээцгээе.',
        openRoles: 'Нээлттэй ажлын байр',
        noRoles: 'Одоогоор нээлттэй ажлын байр байхгүй байна.',
        noRolesHint: 'Удахгүй дахин шалгана уу, эсвэл холбоо барих хуудасаар дамжуулан өөрийгөө танилцуулна уу.',
        openAppTitle: 'Чөлөөт өргөдөл',
        openAppText: 'Тохирох ажлын байр олдсонгүй юу? Та хэрхэн хувь нэмэр оруулахыг хүсэж буйгаа бидэнд хэлээрэй.',
        openAppCta: 'Холбогдох',
        viewRole: 'Дэлгэрэнгүй',
        deadline: 'Өргөдлийн эцсийн хугацаа',
        apply: 'Өргөдөл илгээх',
        back: 'Бүх ажлын байр',
        aboutRole: 'Ажлын байрны тухай',
        requirements: 'Шаардлага',
        closed: 'Энэ ажлын байр хаагдсан.',
        loadError: 'Ажлын байруудыг ачаалж чадсангүй. Дараа дахин оролдоно уу.',
        form: {
          title: 'Энэ ажлын байранд өргөдөл өгөх',
          name: 'Овог нэр',
          email: 'И-мэйл',
          phone: 'Утас (заавал бус)',
          linkedin: 'LinkedIn эсвэл портфолио (заавал бус)',
          cv: 'CV-ийнхээ холбоос',
          cvHelp: 'Google Drive, Dropbox эсвэл LinkedIn зэрэг холбоос оруулна уу.',
          message: 'Та яагаад сонирхож байна вэ?',
          consent: 'Миний мэдээллийг энэ өргөдлийг хянахад ашиглахыг зөвшөөрч байна.',
          submit: 'Өргөдөл илгээх',
          sending: 'Илгээж байна...',
          successTitle: 'Өргөдөл илгээгдлээ',
          successText: 'Баярлалаа. Бид таны өргөдлийг хүлээн авсан бөгөөд тантай эргэн холбогдох болно.',
          error: 'Өргөдлийг илгээж чадсангүй. Дахин оролдоно уу.'
        }
      },
      collab: {
        tag: 'Түншлэл',
        titleNormal: 'Дараагийн бүлгийг ',
        titleItalic: 'хамтдаа бүтээцгээе',
        desc: 'Соёл нь Австри, Монгол хоёрын хооронд бат бөх гүүр босгодог гэдэгт бидэнтэй адил итгэдэг түнш, байгууллага, хувь хүмүүстэй хамтран ажиллахад бид таатай байна.',
        institutions: { title: 'Байгууллагууд', text: 'Элчин сайдын яам, их сургууль, соёлын байгууллагууд: хамтарсан хөтөлбөр, солилцоо, арга хэмжээ.' },
        businesses: { title: 'Бизнесүүд', text: 'Австри, Монголтой холбоотой компаниуд: холбоо сүлжээ, танигдах байдал, ивээн тэтгэлэг.' },
        individuals: { title: 'Хувь хүмүүс', text: 'Оюутан, мэргэжилтэн, сайн дурынхан: манай хамт олон, арга хэмжээ, төслүүдэд нэгдээрэй.' },
        learnMore: 'Дэлгэрэнгүй',
        ctaPartner: 'Түнш болох',
        ctaMember: 'Гишүүн болох'
      },
      legacy: {
        title: 'Хамтын ажиллагааны',
        titleItalic: 'Урилга',
        quote: 'Аугаа үйл хэрэг хамтын хүчээр бүтдэг гэдэгт бид итгэдэг. Тиймээс шинийг санаачлагчид, соёлын зүтгэлтнүүд болон байгууллагуудыг Австри, Монгол хоёр орныг холбох динамик гүүрийг хамтдаа бүтээхийг урьж байна.',
        archery: 'Түншлэл',
        tradition: 'Эв нэгдэл',
        horsemanship: 'Инноваци',
        freedom: 'Ирээдүй',
        wrestling: 'Солилцоо',
        strength: 'Өсөлт',
        wisdom: 'Алсын хараа',
        heritage: 'Нөлөөлөл'
      },
      highlight: {
        tag: 'Онцлох',
        title: 'Соёлын наадам:',
        titleItalic: 'Талын цуурай',
        desc: 'Монгол хөгжим, уламжлалт бүжиг, амтат хоолтой мартагдашгүй амралтын өдрүүдэд бидэнтэй нэгдээрэй. Монголын баялаг өв соёлыг Вена хотод мэдрээрэй.',
        date: '2026 оны 6-р сарын 15-17',
        nextEvent: 'Дараагийн арга хэмжээ',
        audience: 'Бүх хүнд нээлттэй',
        cta: 'Бүх арга хэмжээг үзэх'
      },
      impactCta: {
        title: 'Соёлоо хамтдаа өвлүүлье',
        desc: 'Таны цаг, ур чадвар, дэмжлэг нь хэлээ өвлүүлэх, баяраа тэмдэглэх, Вена дахь хүмүүсийг ойртуулахад тусална.',
        cta: 'Хэрхэн туслах вэ'
      },
      homeMembership: {
        tag: 'Албан ёсны гишүүнчлэл',
        titleNormal: 'Хамт олондоо ',
        titleItalic: 'нэгдээрэй',
        desc: 'Австри, Монголыг холбосон энэхүү өргөжин тэлж буй платформд нэгдээрэй. Дээд зэрэглэлийн холбоо сүлжээ, соёлын арга хэмжээ болон хамтын ажиллагааны боломжуудыг аваарай.',
        btnApply: 'Гишүүнээр элсэх',
        btnExplore: 'Боломжуудыг үзэх',
        slides: {
          professional: {
            title: 'Мэргэжлийн хамт олон',
            benefit1: 'Олон улсын холбоо сүлжээ',
            benefit2: 'Тусгай арга хэмжээний урилга',
            benefit3: 'Форумд урьдчилан бүртгүүлэх',
            benefit4: 'Соёл болон мэргэжлийн солилцоо'
          },
          student: {
            title: 'Оюутны гишүүнчлэл',
            benefit1: 'Залуучуудын сүлжээнд нэгдэх',
            benefit2: 'Менторшип боломжууд',
            benefit3: 'Хямдралтай арга хэмжээний тасалбар',
            benefit4: 'Ажил мэргэжлийн хөгжлийн дэмжлэг'
          },
          institutional: {
            title: 'Байгууллагын түншлэл',
            benefit1: 'Брэндийн танигдах байдал',
            benefit2: 'Тусгайлан зохион байгуулсан B2B танилцуулга',
            benefit3: 'Хамтран зохион байгуулах боломж',
            benefit4: 'Стратегийн зөвлөгөө авах боломж'
          }
        }
      },
      about: {
        tag: 'Бидний түүх',
        story: 'Бидний түүх ба',
        mission: 'Алсын хараа',
        bridging: 'Бидний',
        cultures: 'түүх',
        founded: 'Австри дахь Монгол Төв нь хоёр орны соёлын солилцоо, дипломат харилцааг өргөжүүлэх, нийгэм-эдийн засгийн хамтын ажиллагааг хөгжүүлэх стратегийн алсын харааны үндсэн дээр Вена хотноо байгуулагдсан.',
        heritage: 'Бидний стратеги',
        hubTitle: 'Хоёр талт харилцааны төв',
        hubDesc1: 'Европын зүрхэнд үйл ажиллагаа явуулдаг манай байгууллага Монголын өв соёлыг Европын шинэлэг санаатай холбодог. Бид холбоо сүлжээ тогтоох, соёлын танилцуулга, хамтарсан төсөл хөтөлбөрийг дэмждэг.',
        hubDesc2: 'Бидний үйл ажиллагаа нь Австри болон Монгол улсын хооронд урт хугацааны түншлэлийг бий болгох зорилготой бизнес уулзалт, орчин үеийн соёлын арга хэмжээ болон академик сургалтуудаас бүрддэг.',
        hubDesc3: 'Соёл бол харилцан итгэлцлийн хамгийн бат бөх суурь гэж бид үздэг. Монгол уламжлалыг Европын хэв маягтай уялдуулснаар бид эдийн засаг болон соёлын өсөлтийг авчрах стратегийн түншлэлийг байгуулахыг зорьдог.',
        vision: {
          title: 'Бидний стратегийн алсын хараа',
          desc: 'Австри, Монголын эрх ашгийг холбосон найдвартай гүүр болж, харилцан хүндэтгэл, соёлын олон талт байдал, бат бөх стратегийн түншлэл дээр суурилсан ирээдүйг цогцлоох.'
        },
        values: {
          tag: 'Үндсэн зарчим',
          title: 'Үнэт зүйлс',
          desc: 'Шударга байдал, соёлын дипломат харилцаа, нийгмийн хариуцлага болон мэргэжлийн өндөр түвшин нь бидний хэрэгжүүлэх санаачилга бүрийг чиглүүлдэг.'
        },
        impact: {
          title: 'Бидний нөлөө',
          desc: 'Бид хандивын санаачилгаараа дамжуулан Вена хот болон Монгол орны өргөн уудам нутагт утга учиртай үйл хэргийг дэмждэг.'
        },
        team: {
          tag: 'Удирдлага',
          title: 'Манай баг',
          quote: '"Европ дахь Монгол өв соёлыг хадгалан хамгаалах, сурталчлах үйлсэд зүтгэж буй мэргэжлийн баг хамт олон."',
          roles: {
            director: 'Үүсгэн байгуулагч',
            manager: 'Үүсгэн байгуулагч',
            outreach: 'Олон нийтийн харилцаа',
            delger: 'Үүсгэн байгуулагч, гүйцэтгэх захирал'
          }
        },
        benefitsSection: {
          tag: 'Зорилго ба давуу талууд',
          title: 'Яагаад манай сүлжээнд нэгдэх вэ?',
          desc: 'Олон улсын танхимуудын жишгээр Австри дахь Монгол Төв нь холбоо тогтоох, суралцах, хөгжих хосгүй боломжуудыг санал болгодог. Бидний зорилго бол Австри, Монголын хооронд хоёр талын бат бөх харилцааг хөгжүүлэхийн зэрэгцээ манай хамт олонд бодит үр өгөөжийг хүргэх явдал юм.',
          items: {
            networking: {
              title: 'Холбоо сүлжээ ба харилцаа',
              desc: 'Монгол мэргэжилтнүүд, соёлын элч төлөөлөгчид болон Австрийн түншүүдтэй дээд түвшний сүлжээнд урт хугацааны бат бөх харилцаа бий болгох.'
            },
            events: {
              title: 'Тусгай арга хэмжээнүүд',
              desc: 'Манай соёлын наадам, хаалттай воркшоп, VIP уулзалтууд олон нийтэд зарлагдахаас өмнө урьдчилан оролцох давуу эрхтэй болох.'
            },
            visibility: {
              title: 'Танигдах байдал ба сурталчилгаа',
              desc: 'Монгол өвтэй уялдсан төсөл, бизнесийн санаачилгаа манай дижитал платформ болон олон нийтийн арга хэмжээгээр дамжуулан танилцуулах.'
            },
            insights: {
              title: 'Соёлын гүнзгий мэдээлэл',
              desc: 'Монголын түүх, соёл, орчин үеийн хөгжил, бизнесийн харилцааны талаарх мэргэжлийн түвшний гүн гүнзгий мэдээлэл, судалгааг авах.'
            },
            advocacy: {
              title: 'Эрх ашгийг хамгаалах, дуу хоолой',
              desc: 'Гадаад дахь монголчуудыг дэмжих, шударга, соёлыг хүндэтгэсэн бодлогыг сурталчлах нийтийн хүчин чармайлтад өөрийн дуу хоолойгоо нэмээрэй.'
            },
            mentorship: {
              title: 'Менторшип',
              desc: 'Төв Европын орнуудад ажил мэргэжлээ хөгжүүлэх, дасан зохицоход туршлагатай мэргэжилтнүүдээс заавар, зөвлөгөө, дэмжлэг авах.'
            }
          }
        },
        join: {
          tag: 'Манай гэр бүлд нэгдээрэй',
          title: 'Гишүүн',
          titleItalic: 'Болох',
          desc: 'Бидний аялалд нэгдэх хүсэл тэмүүлэлтэй хүмүүсийг бид үргэлж хайж байдаг. Хамтдаа өөрчлөлтийг бүтээцгээе!',
          form: {
            name: 'Таны нэр',
            email: 'И-мэйл хаяг',
            reason: 'Та яагаад бидэнтэй нэгдэхийг хүсэж байна вэ?',
            submit: 'Өргөдөл илгээх'
          }
        }
      },
      events: {
        tag: 'Хуанли',
        title: 'Манай',
        titleItalic: 'арга хэмжээ',
        subtitle: 'Соёлын наадмаас эхлээд сургалт семинар хүртэл монгол өв соёлыг тэмдэглэх, мэдрэх арга хэмжээнд нэгдээрэй.',
        register: 'Одоо бүртгүүлэх',
        nextUpcoming: 'Дараагийн арга хэмжээ',
        viewDetails: 'Дэлгэрэнгүй үзэх',
        price: 'Үнэ',
        date: 'Огноо',
        time: 'Цаг',
        location: 'Байршил',
        category: 'Төрөл',
        tba: 'Удахгүй зарлана',
        vienna: 'Вена',
        defaultCategory: 'Арга хэмжээ',
        bespoke: {
          title: 'Тусгай',
          titleItalic: 'Соёлын туршлага',
          desc: 'Бид Монгол өв соёлтой илүү гүнзгий холбогдохыг хүссэн байгууллага, хувь хүмүүст зориулсан соёлын зөвлөгөө, тусгай арга хэмжээний төлөвлөлтийг санал болгож байна.',
          cta: 'Хувиар холбогдох'
        },
        details: {
          notFound: 'Арга хэмжээ олдсонгүй',
          back: 'Арга хэмжээ рүү буцах',
          category: 'Соёлын арга хэмжээ',
          date: 'Огноо',
          time: 'Цаг',
          location: 'Байршил',
          included: 'Багтсан зүйлс',
          fee: 'Бүртгэлийн хураамж',
          cta: 'Суудлаа баталгаажуулах'
        }
      },
      news: {
        tag: 'Сэтгүүл',
        title: 'Мэдээ ба',
        titleItalic: 'Мэдээлэл',
        subtitle: 'Манай хамт олны үйл ажиллагаа, соёлын мэдээлэл, байгууллагын шинэчлэлийн талаар мэдээлэлтэй байгаарай.',
        readMore: 'Дэлгэрэнгүй',
        readFull: 'Бүрэн эхийг унших',
        featured: 'Онцлох',
        update: 'Шинэчлэлт',
        noNews: 'Одоогоор нийтлэл олдсонгүй.',
        tagline: 'Австри дахь монголчуудын нийгэмлэгийн мэдээ',
        latest: 'Сүүлийн мэдээ',
        moreNews: 'Бусад мэдээ',
        postedOn: 'Нийтэлсэн огноо',
        ourVoice: 'Бидний дуу хоолой',
        featuredNews: 'Онцлох мэдээ',
        allNews: 'Бүх мэдээ',
        readStory: 'Унших',
        featuredTag: 'Онцлох',
        featuredEvent: 'Онцлох арга хэмжээ',
        newsletter: {
          title: 'Мэдээлэлтэй',
          titleItalic: 'байгаарай',
          desc: 'Австри болон Монгол улсын соёл, эдийн засгийн талаарх онцгой мэдээлэл авахын тулд манай улирал тутмын сэтгүүлд бүртгүүлээрэй.',
          placeholder: 'И-мэйл хаяг',
          cta: 'Бүртгүүлэх',
          success: 'Баярлалаа! Та манай мэдээллийн товхимолд бүртгүүллээ.',
          error: 'Таны бүртгэлийг хадгалж чадсангүй. Дараа дахин оролдоно уу эсвэл info@mongoliancenter.org хаягаар бичнэ үү.'
        },
        details: {
          back: 'Бүх мэдээ рүү буцах',
          notFound: 'Энэ мэдээ олдсонгүй.'
        }
      },
      gallery: {
        back: 'Галерей руу буцах',
        tag: 'Үзэсгэлэн',
        title: 'Дүрслэх',
        titleItalic: 'Өв соёл',
        subtitle: 'Монголын урлаг, гэрэл зураг, уламжлалт гар урлалын цуглуулгатай танилцаарай.',
        all: 'Бүх бүтээл',
        ourVision: 'Бидний алсын хараа',
        featuredGallery: 'Онцлох галлерей',
        allGallery: 'Бүх галлерей',
        viewCapture: 'Харах',
        painting: 'Уран зураг',
        photography: 'Гэрэл зураг',
        crafts: 'Гар урлал',
        traditional: 'Уламжлалт',
        contemporary: 'Орчин үеийн',
        crossCultural: 'Олон соёлын',
        viewArtwork: 'Бүтээлийг үзэх',
        by: 'Зохиогч:',
        submission: {
          title: 'Өөрийн',
          titleItalic: 'төсөөллөө харуулаарай',
          desc: 'Бид биет болон дижитал үзэсгэлэндээ оролцуулах авьяаслаг уран бүтээлчдийг үргэлж эрж байдаг. Өөрийн бүтээлээ манай олон улсын хамт олонтой хуваалцаарай.',
          cta: 'Портфолио илгээх'
        },
        artworks: {
          spirit: { title: 'Талын сүнс', artist: 'Бат-Эрдэнэ Б.' },
          nomad: { title: 'Нүүдэлчний аялал', artist: 'Саран Г.' },
          vienna: { title: 'Вена цэнхэр', artist: 'Энхмаа Т.' },
          sky: { title: 'Мөнх тэнгэр', artist: 'Очир П.' },
          gobi: { title: 'Алтан говь', artist: 'Цолмон Д.' },
          urban: { title: 'Хотын нүүдэлчин', artist: 'Зоригоо С.' }
        }
      },
      impact: {
        tag: 'Таны дэмжлэг',
        title: 'Хандив',
        titleItalic: 'Өргөх',
        subtitle: 'Бидний үйл ажиллагааны цөм нь нөлөөлөл юм. Сайн үйлсийн аянаараа дамжуулан бид эв нэгдэл, соёлын солилцоо, нийгмийн хариуцлагыг дэмждэг.',
        totalImpact: '2026 оны нийт нөлөөлөл',
        initiatives: {
          tag: 'Үндсэн',
          title: 'Санаачилга',
          desc: 'Бидний ажил тогтвортой өсөлт, соёлын ойлголтыг дэмжих гурван стратегийн тулгуур дээр төвлөрдөг.',
          preservation: 'Соёлын өвийг хадгалах',
          preservationDesc: 'Европ даяар Монголын уламжлалт урлаг, хөгжим, хэлний хөтөлбөрүүдийг дэмжих.',
          bridge: 'Эдийн засгийн гүүр',
          bridgeDesc: 'Австри болон Монголын аж ахуйн нэгжүүдийн хооронд худалдаа, хөрөнгө оруулалтын боломжийг хөнгөвчлөх.',
          exchange: 'Боловсролын солилцоо',
          exchangeDesc: 'Академик хамтын ажиллагаа болон оюутан солилцооны хөтөлбөрүүдийн боломжийг бий болгох.'
        },
        donate: 'Хандив өгөх',
        goal: 'Зорилго',
        stats: {
          events: 'Соёлын арга хэмжээ',
          members: 'Хамт олны гишүүд',
          scholarships: 'Олгосон тэтгэлэг',
          partnerships: 'Бизнесийн түншлэл'
        },
        more: {
          tag: 'Тусалах бусад арга',
          title: 'Дэмжих олон арга бий',
          desc: 'Хандив бол зөвхөн нэг арга. Та цаг заваа, ур чадвараа, танил тал, холбоо сүлжээгээ ч өгч болно.',
          w1Title: 'Гишүүн болох',
          w1Desc: 'Хамт олонд нэгдэж, бидний ажлыг жилийн турш дэмжээрэй.',
          w1Cta: 'Гишүүнчлэл үзэх',
          w2Title: 'Сайн дураар ажиллах эсвэл нэгдэх',
          w2Desc: 'Арга хэмжээ, төслүүд дээр цаг заваа, ур чадвараа нэмэрлээрэй.',
          w2Cta: 'Боломжуудыг үзэх',
          w3Title: 'Түнш болох',
          w3Desc: 'Байгууллага, компаниуд төсөл, арга хэмжээг бидэнтэй хамтран дэмжиж болно.',
          w3Cta: 'Холбогдох',
          w4Title: 'Банкны шилжүүлэг',
          w4Desc: 'Шууд хандивлахыг хүсвэл бидэнд бичээрэй, бид банкны мэдээллээ илгээнэ.',
          w4Cta: 'И-мэйл бичих',
          explore: 'Дэлгэрэнгүй'
        },
        trust: {
          tag: 'Ил тод байдал',
          title: 'Бид хэн болохоо нээлттэй хэлнэ',
          desc: 'Бид Вена хотод бүртгэлтэй ашгийн бус нийгэмлэг юм. Бүртгэлийн мэдээлэл, засаглал, холбоо барих мэдээлэл нийтэд нээлттэй.',
          cta: 'Засаглалтай танилцах',
          cta2: 'Хуулийн мэдээлэл',
          cardTitle: 'Бүртгэлтэй нийгэмлэг',
          nameLabel: 'Нэр',
          addressLabel: 'Хаяг'
        },
        donation: {
          tag: 'Бидний зорилгыг дэмжих',
          title1: 'Гэрээс хол,',
          title2: 'гэрийн',
          title3: 'дулаан',
          title4: '',
          mainDesc: 'Тал нутгаас хол ч манай хүүхдүүд монгол бичиг сурч, ахмадууд маань дуугаа дамжуулж, гэр бүлүүд Наадам, Цагаан сараа хамтдаа тэмдэглэдэг. Таны хандив Австри дахь энэ хамт олныг амьд байлгана.',
          impactNote: 'Хандив бүр Австри дахь монгол хэлний хичээл, соёлын баяр ёслол, хамт олны уулзалтыг дэмжинэ.',
          taxNote: 'Австри дахь Монголын Төв нь бүртгэлтэй ашгийн бус нийгэмлэг юм (ZVR 1673049268).',
          chooseAmount: 'Дүнгээ сонгоно уу',
          oneTime: 'Нэг удаагийн хандив',
          pendingTag: 'Бэлтгэгдэж байна',
          pendingTitle: 'Онлайн хандив удахгүй нээгдэнэ',
          pendingText: 'Бид холбооныхоо өөрийн хандивын дансыг нээж байна. Данс бэлэн болтол онлайнаар хандив өгөх боломжгүй.',
          pendingAsk: 'Өөр байдлаар туслах эсвэл данс нээгдэхэд мэдээлэл авахыг хүсвэл бидэнд бичээрэй.',
          pendingCta: 'И-мэйл бичих',
          small: 'Нэг хүүхдэд сургалтын материал олгоно.',
          medium: 'Хамт олны соёлын сургалтыг дэмжинэ.',
          large: 'Уламжлалт олдворуудыг хадгалан хамгаалахад зарцуулна.',
          extra: 'Соёлын томоохон солилцооны арга хэмжээг ивээн тэтгэнэ.',
          customPlaceholder: 'Дүнгээ оруулна уу',
          customCta: 'Хандив өгөх',
          secure: 'PayPal-ээр найдвартай төлбөр',
          invalidAmount: 'Зөв дүн оруулна уу.',
          successTitle: 'Дэмжлэг үзүүлсэнд баярлалаа!',
          successDesc: 'Таны хувь нэмэр бодит өөрчлөлтийг авчирна.',
          gives: 'Таны хандив бидэнд тусална',
          g1: 'Хүүхдүүдэд монгол хэл, бичиг заахад',
          g2: 'Наадам, Цагаан сар зэрэг ёс заншлаа хамтдаа тэмдэглэхэд',
          g3: 'Венад хүн бүхэнд нээлттэй хамт олны орон зайг хадгалахад',
          giveBtn: '€{{amount}} хандивлах',
          thanks: 'Баярлалаа. Бид бүгдээрээ талархаж байна.'
        }
      },
      footer: {
        desc: 'Австри дахь Монголын Төв нь хоёр орны соёлын дипломат харилцааг өргөжүүлэх, стратегийн түншлэлийг дэмжих, соёлын өвийг хамгаалах чиглэлээр үйл ажиллагаа явуулдаг төрийн бус байгууллага юм.',
        navTitle: 'Цэс',
        legalTitle: 'Хууль эрх зүй',
        privacy: 'Нууцлалын бодлого',
        terms: 'Үйлчилгээний нөхцөл',
        imprint: 'Хуулийн мэдээлэл',
        governance: 'Засаглал',
        copyright: '© {{year}} Австри дахь Монголын Төв.',
        vienna: 'Вена',
        ulaanbaatar: 'Улаанбаатар'
      },
      contactPage: {
        tag: 'Холбоо барих',
        title: 'Бид таны',
        titleItalic: 'мэдээг хүлээж байна',
        intro: 'Арга хэмжээ, гишүүнчлэл, сайн дурын ажил эсвэл хамтын ажиллагааны талаар асуух зүйл байна уу? Бидэнд бичээрэй, бид аль болох түргэн хариулна.',
        visit: 'Бидэнтэй уулзаарай',
        maps: 'Google Maps дээр нээх',
        email: 'И-мэйл',
        phone: 'Утас',
        formTitle: 'Бидэнд зурвас илгээх',
        formIntro: 'Маягтыг бөглөхөд таны зурвас манай багт шууд очно.',
        firstName: 'Нэр',
        lastName: 'Овог',
        yourEmail: 'И-мэйл хаяг',
        topic: 'Юуны тухай вэ?',
        message: 'Таны зурвас',
        messagePh: 'Бид хэрхэн туслах вэ?',
        newsletter: 'Мэдээллийн товхимол бас илгээгээрэй',
        consent: 'Илгээснээр та мэдээллээ зөвхөн танд хариу өгөх зорилгоор ашиглахыг бидэнд зөвшөөрч байна. Манай',
        send: 'Илгээх',
        sending: 'Илгээж байна…',
        success: 'Баярлалаа! Таны зурвас илгээгдлээ. Бид удахгүй хариу өгнө.',
        error: 'Уучлаарай, зурвас илгээгдсэнгүй. Дахин оролдоно уу эсвэл info@mongoliancenter.org хаягаар бичнэ үү.',
        t1: 'Ерөнхий асуулт',
        t2: 'Гишүүнчлэл',
        t3: 'Арга хэмжээ',
        t4: 'Сайн дурын ажил, ажлын байр',
        t5: 'Түншлэл, ивээн тэтгэлэг',
        t6: 'Хэвлэл мэдээлэл',
        nameTitle: 'Нууцлалын бодлого'
      },
      contact: {
        tag: 'Холбоо барих',
        title: 'Бидэнтэй',
        titleItalic: 'Түншлэх',
        subtitle: 'Та бидэнтэй хамтран ажиллах, төсөл хөтөлбөр ивээн тэтгэх эсвэл соёл, эдийн засгийн боломжуудыг судлахыг хүсэж байна уу? Вена дахь манай гүйцэтгэх багтай шууд холбогдоно уу.',
        info: {
          location: 'Төв оффис',
          vienna: 'Вена, Австри',
          hub: 'Соёл, бизнесийн төв',
          email: 'Гүйцэтгэх багийн и-мэйл',
          phone: 'Шууд холбогдох утас',
          hours: 'Да-Ба, 10:00 - 18:00',
          quote: '"Утга учиртай яриа хэлцэл, өндөр үнэ цэнэ бүхий тогтвортой түншлэлээр дамжуулан зах зээл болон соёлыг холбоно."'
        },
        form: {
          title: 'Түншлэл эхлүүлэх',
          firstName: 'Нэр',
          lastName: 'Овог',
          email: 'Албаны и-мэйл',
          subject: 'Сонирхсон чиглэл',
          message: 'Санал / Хүсэлт',
          send: 'Хүсэлт илгээх',
          placeholders: {
            firstName: 'Бат',
            lastName: 'Болд',
            email: 'bat@company.com',
            message: 'Харилцан ашигтай нөлөөллийг бий болгохын тулд бид хэрхэн хамтран ажиллах вэ?'
          },
          subjects: {
            general: 'Ерөнхий асуулт',
            investment: 'Хөрөнгө оруулалтын боломж',
            cultural: 'Соёлын түншлэл',
            events: 'Арга хэмжээний хамтын ажиллагаа'
          }
        },
        success: 'Таны хүсэлтийг хүлээн авлаа. Манай баг тун удахгүй тантай холбогдох болно.',
        error: 'Хүсэлт илгээхэд алдаа гарлаа. Дахин оролдоно уу эсвэл бидэнтэй шууд холбогдоно уу.'
      },
      cookies: {
        title: 'Күүки',
        description: 'Бид сайтыг ажиллуулах болон хэрхэн ашиглаж буйг ойлгохын тулд күүки ашигладаг.',
        policy: 'Нууцлалын бодлого',
        settings: 'Тохиргоо',
        reject: 'Татгалзах',
        accept: 'Зөвшөөрөх',
        preferences: 'Өгөгдлийн тохиргоо',
        save: 'Тохиргоог хадгалах',
        essential: 'Үндсэн',
        essentialDesc: 'Сайтыг аюулгүй ажиллуулахад шаардлагатай.',
        analytics: 'Шинжилгээ',
        analyticsDesc: 'Зочдын хандалтын хэв шинжийг ойлгоход тусална.',
        marketing: 'Маркетинг',
        marketingDesc: 'Соёлын арга хэмжээг сурталчлахад ашиглана.'
      },
      membershipPage: {
        hero: {
          tag: 'Гишүүнчлэл',
          titleNormal: 'Манай хамт олонд ',
          titleItalic: 'нэгдээрэй',
          subtitle: 'Соёл, боловсрол, бизнес болон олон улсын хамтын ажиллагаагаар дамжуулан Австри, Монголын харилцааг хөгжүүлж буй, өргөжин тэлж буй платформд нэгдээрэй.',
          btnIndividual: 'Хувь хүний гишүүнчлэл',
          btnInstitutional: 'Байгууллагын гишүүнчлэл'
        },
        benefits: {
          tag: 'Давуу талууд',
          titleNormal: 'Гишүүн болж, манай ',
          titleItalic: 'боломжуудыг',
          titleSuffix: ' ашиглаарай',
          desc: 'Хоёр орны хамтын ажиллагааны дээд түвшний сүлжээнд нэгдэж, зөвхөн манай гишүүдэд зориулсан давуу талуудыг мэдрээрэй.',
          btnPlans: 'Сонголтуудыг үзэх',
          feature1: {
            title: 'Холбоо тогтоох боломж ба арга хэмжээ',
            desc: 'Онцгой форум, соёлын үдэш, холбоо сүлжээний хүлээн авалтаар дамжуулан мэргэжилтнүүд, дипломатууд, бизнесийн удирдагчидтай танилцаж харилцаа тогтоох.'
          },
          feature2: {
            title: 'Дэлгэрэнгүй мэдээлэлд хандах',
            desc: 'Хоёр талын харилцаа, соёлын хөгжил болон эдийн засгийн боломжуудын талаарх дэлгэрэнгүй мэдээ мэдээллийг цаг алдалгүй хүлээн авах.'
          },
          feature3: {
            title: 'Элчин сайдын яам болон шийдвэр гаргагчидтай холбогдох',
            desc: 'Вена дахь Монгол Улсын Элчин сайдын яам болон хоёр орны өндөр түвшний улс төрийн шийдвэр гаргагчидтай шууд холбогдох боломж.'
          },
          feature4: {
            title: 'Эрх ашгийг хамгаалах ба төлөөлөх',
            desc: 'Соёл ба бизнесийн талбарт монгол-австрийн хамт олны ашиг сонирхлыг төлөөлөн илэрхийлэх нэгдсэн дуу хоолой болох.'
          },
          feature5: {
            title: 'Мөн бусад олон боломж...',
            desc: 'Менторшип хөтөлбөрөөс эхлээд хамтарсан санаачилга, олон нийтийн төслүүдэд тэргүүлэн оролцох боломж хүртэл.'
          }
        },
        process: {
          titleNormal: 'Хэрхэн ',
          titleItalic: 'өргөдөл гаргах вэ',
          desc: 'Австри дахь Монголын Төвд элсэх үйл явц энгийн бөгөөд хамт олноо идэвхтэй, эв нэгдэлтэй байлгахад чиглэнэ.',
          step1: {
            title: 'Өргөдөл гаргах',
            desc: 'Онлайн гишүүнчлэлийн маягтыг өөрийн мэдээлэл болон мэргэжлийн туршлагаа бичиж бөглөнө үү.'
          },
          step2: {
            title: 'Удирдах зөвлөлийн хяналт',
            desc: 'Манай удирдах зөвлөл өргөдлийг сар бүр хянаж, манай үнэт зүйл, зорилготой нийцэж буйг баталгаажуулдаг.'
          },
          step3: {
            title: 'Тавтай морил!',
            desc: 'Өргөдөл батлагдсаны дараа та угтах багц хүлээн авч, сүлжээнд нэвтрэх эрхтэй болно.'
          }
        },
        tiers: {
          titleNormal: 'Гишүүнчлэлийн ',
          titleItalic: 'Зэрэглэлүүд',
          desc: 'Өөрийн идэвхтэй хамтын ажиллагааны түвшнээс хамааран танд болон танай байгууллагад хамгийн тохиромжтой зэрэглэлийг сонгоорой.',
          annual: 'Жил бүр',
          free: 'Үнэгүй',
          custom: 'Тохиролцох',
          hours: '/ жил',
          payLater: 'Та одоо өргөдлөө өгч болно, гэхдээ төлбөрөө түр төлөх хэрэггүй. Холбооны өөрийн банкны данс нээгдмэгц бид танд бичнэ.',
          under25: '/ 25-аас доош насны',
          recommended: 'Санал болгох',
          student: {
            name: 'Оюутан ба залуучууд',
            desc: '25 хүртэлх насны залуучууд болон суралцаж буй оюутнуудад зориулсан бүрэн үнэ төлбөргүй жилийн гишүүнчлэл.',
            cta: 'Үнэгүй гишүүнчлэлийг идэвхжүүлэх',
            benefits: [
              'Арга хэмжээнд үнэ төлбөргүй оролцох эрх (жилд 2 удаа)',
              'Олон нийтийн арга хэмжээнд оролцох',
              'Оюутнуудын сүлжээний уулзалт',
              'Мэдээллийн товхимол хүлээн авах',
            ]
          },
          professional: {
            name: 'Мэргэжилтэн',
            desc: 'Мэргэжилтнүүд, бизнес эрхлэгчид, эрдэмтэн судлаачид болон уран бүтээлчдэд зориулсан.',
            cta: 'Мэргэжлийн гишүүнээр элсэх',
            benefits: [
              'Мэргэжилтнүүдийн сүлжээнд бүрэн нэвтрэх эрх',
              'Арга хэмжээний тасалбарыг хямдралтай авах',
              'Онцгой холбоо сүлжээний оройн зоог',
              'Форумд тэргүүлэн бүртгүүлэх',
              'Гишүүдийн лавлахад нэр бичигдэх',
            ]
          },
          institutional: {
            name: 'Байгууллага',
            desc: 'Компаниуд, их дээд сургуулиуд, элчин сайдын яам, олон улсын болон төрийн бус байгууллагуудад зориулсан.',
            cta: 'Байгууллагын гишүүнээр элсэх',
            benefits: [
              'Төлөөлөгчийн 5 хүртэлх гишүүнчлэл',
              'Түншээр лого байршуулах',
              'Арга хэмжээг хамтран зохион байгуулах боломжууд',
              'B2B/B2G түншлэл олоход дэмжлэг',
              'Лавлах дахь тусгай профайл'
            ]
          }
        },
        partners: {
          tag: 'Бидэнд итгэдэг',
          title: 'Манай компани, байгууллагын түншүүд',
          desc: 'Хоёр орны харилцаа, соёлын солилцоо, тогтвортой өсөлтийг дэмжих зорилготой нэр хүндтэй байгууллагуудын сүлжээнд нэгдээрэй.'
        },
        directory: {
          titleNormal: 'Манай хамт олонтой ',
          titleItalic: 'танилцаарай',
          desc: 'Бидний эгнээнд оюутан залуус, дипломатууд, уран бүтээлчдээс эхлээд бизнесийн удирдагчид багтдаг. Австри-Монголын сүлжээнд хэн аль хэдийн нөлөө үзүүлж байгааг лавлахаас харна уу.',
          cta: 'Гишүүдийн лавлахыг үзэх'
        },
        finalCta: {
          titleNormal: 'Австри-Монголын хамтын ажиллагааны ',
          titleItalic: 'сүлжээнд нэгдээрэй',
          desc: 'Соёлын солилцоо, мэргэжлийн хамтын ажиллагаа, олон улсын харилцааны нэг хэсэг болоорой.',
          cta: 'Гишүүнчлэлд өргөдөл гаргах'
        },
        form: {
          signInRequired: 'Нэвтрэх шаардлагатай',
          loginDesc: 'Та Google хаягаараа системд нэвтэрснээр {{tier}} гишүүнчлэлд бүртгүүлэх боломжтой болно.',
          signInBtn: 'Google хаягаар нэвтрэх',
          backBtn: 'Цуцлах ба буцах',
          submittedTitle: 'Өргөдөл амжилттай илгээгдлээ!',
          submittedDesc: 'Өргөдөл гаргасанд баярлалаа. Гишүүнчлэлийн өргөдлийг манай удирдах зөвлөл гараар хянаж баталгаажуулдаг тул таны төлөв одоогоор "Хянагдаж байна" болсон.',
          submittedStudentTip: 'Хэрэв та "Оюутан ба залуучууд" зэрэглэлээр өргөдөл гаргасан бол батлагдаж идэвхжсэний дараа жилд 2 удаа арга хэмжээнд үнэ төлбөргүй бүртгүүлэх боломжтой.',
          profileBtn: 'Профайл руу очих',
          tiersBtn: 'Гишүүнчлэлийн зэрэглэлүүд',
          backToMemberships: 'Гишүүнчлэл рүү буцах',
          applyTitle: '{{tier}} гишүүнчлэлийн өргөдөл',
          subtitleText: 'Австри-Монголын хамтын ажиллагааны сүлжээ',
          errAge: '"Оюутан ба залуучууд" зэрэглэл нь зөвхөн 25 хүртэлх насны хүмүүст зориулагдсан. Та одоогоор {{age}} настай байна. Тиймээс "Мэргэжилтэн" зэрэглэлээр өргөдөл гаргана уу.',
          errSubmit: 'Өргөдлийг илгээхээс өмнө маягтын алдааг засна уу.',
          errGeneric: 'Өргөдлийг илгээхэд алдаа гарлаа.',
          statusPending: 'Өргөдлийг хянаж байна',
          statusApproved: 'Өргөдөл батлагдсан',
          statusRejected: 'Өргөдөл татгалзагдсан',
          pendingDesc: 'Таны {{tier}} гишүүнчлэлийн өргөдлийг хүлээн авлаа. Манай баг одоогоор гараар хянаж байна. Дууссаны дараа танд мэдэгдэнэ.',
          approvedDesc: 'Баяр хүргэе! Таны {{tier}} гишүүнчлэлийн өргөдөл батлагдлаа! Таны профайл системд амжилттай шинэчлэгдлээ.',
          rejectedDesc: 'Таны {{tier}} гишүүнчлэлийн өргөдлийг хянаж дууслаа. Харамсалтай нь одоогоор батлах боломжгүй байна. Тусламж хэрэгтэй бол бидэнтэй холбогдоно уу.',
          appSummary: 'Өргөдлийн хураангуй',
          requestedTier: 'Хүссэн зэрэглэл',
          submittedOn: 'Илгээсэн огноо',
          applicantName: 'Өргөдөл гаргагчийн нэр',
          myProfile: 'Миний профайл',
          browseMemberships: 'Гишүүнчлэлүүдийг үзэх',
          secContact: '1. Холбоо барих мэдээлэл',
          labelFirstName: 'Нэр',
          labelLastName: 'Овог',
          labelEmail: 'Google и-мэйл хаяг (холбогдсон)',
          labelPhone: 'Утасны дугаар',
          labelGender: 'Хүйс',
          labelDob: 'Төрсөн огноо',
          labelNationality: 'Иргэний харьяалал',
          genderMale: 'Эрэгтэй',
          genderFemale: 'Эмэгтэй',
          genderOther: 'Бусад',
          genderPreferNotToSay: 'Хэлэхийг хүсэхгүй байна',
          secCredentials: '2. {{tier}} гишүүний мэдээлэл',
          labelSchool: 'Сургууль / Их сургууль',
          labelStudentId: 'Оюутны үнэмлэхний дугаар',
          labelOrgName: 'Байгууллага / компанийн нэр',
          labelPosition: 'Одоогийн албан тушаал',
          labelLinkedin: 'LinkedIn эсвэл мэргэжлийн вэбсайт',
          labelInstName: 'Байгууллагын бүтэн нэр',
          labelWebsite: 'Албан ёсны вэбсайт',
          secMotivation: '3. Элсэх сэдэл',
          labelMotivation: 'Австри-Монголын соёл, бизнесийн хамтын ажиллагаанд та яагаад оролцох хүсэлтэй байгаагаа тайлбарлана уу',
          placeholderMotivation: 'Хамт олондоо ямар үнэ цэн нэмж, юу хүртэхийг хүсэж байгаагаа товч бичнэ үү.',
          submitBtn: 'Гишүүнчлэлийн өргөдөл илгээх'
        }
      },
      marquee: {
        next: 'Дараагийн арга хэмжээ'
      },
      diorama: {
        ger: {
          label: 'Гэр',
          title: 'Монгол Гэр',
          content: 'Уламжлалт монгол гэр нь арьс шир, эсгийгээр бүрсэн зөөврийн, дугуй хэлбэртэй сууц юм. Хурдан буулгаж, морь, сарлагаар зөөх зориулалттай тул тал нутгийн нүүдэлчдийн амьдралд төгс зохицдог.'
        },
        play: {
          label: 'Шагайн наадгай',
          title: 'Шагайн наадгай',
          content: 'Талын хүүхдүүд хонь, ямааны шагайгаар тоглож өсдөг байжээ. Энэхүү тоглоомууд нь хүүхдийн гарын уян хатан байдлыг сайжруулж, нүүдэлчдийн соёл, мэргэ төлөгний салшгүй хэсэг байсан юм.'
        },
        herding: {
          label: 'Мал сүрэг',
          title: 'Айраг ба Мал маллагаа',
          content: 'Мал сүрэг бол тал нутгийн амин сүнс билээ. Гүү сааж бэлтгэдэг айраг нь витаминаар баялаг, дайчид болон нүүдэлчдийг урт аянд ундаалдаг гол ундаа байв.'
        },
        training: {
          label: 'Эрийн гурван наадам',
          title: 'Эрийн гурван наадам',
          content: 'Бөх, сур харваа, хурдан морины уралдааныг "Эрийн гурван наадам" гэдэг. Эдгээр спорт нь амьд үлдэх чадвар болон Монголын цэрэг армийн гол тулгуур байв.'
        },
        naadam: {
          label: 'Наадам',
          title: 'Үндэсний Их Баяр Наадам',
          content: 'Монголын дэлгэр зуны баяр наадамтай танилцаарай. Хүчит бөхчүүдийн дэвэлт, хурдан морьдын уралдаан, мэргэн харваачид болон соёлын баярыг эндээс харах боломжтой.'
        },
        imperial: {
          label: 'Хааны Өргөө',
          title: 'Хааны Өргөө',
          content: 'Монголын эзэнт гүрний төв өргөөнд зочилно уу. Энд Чингис хааны удирдлага дор олон үндэстэн, соёл, худалдааны сүлжээг төвлөрсөн удирдлага дор нэгтгэж чадсан юм.\n\nЭзэн хааны торгон цэргээр хамгаалагдсан энэхүү орон зай нь олон улсын дипломат харилцааны чухал төв байв.'
        },
        nomadic: {
          label: 'Нүүдэлчний амьдрал',
          title: 'Нүүдэлчний амьдрал',
          content: 'Монголчуудын өдөр тутмын уламжлалт, тайван амьдралыг мэдрээрэй. Гэр бүлүүд галын дэргэд цугларч, малчид болон хүүхдүүд тал нутгийг амь оруулдаг.'
        },
        unesco: {
          label: 'ЮНЕСКО-гийн өвийн өргөө',
          title: 'ЮНЕСКО-гийн соёлын биет бус өв',
          content: 'ЮНЕСКО-гийн амьд өвийн өргөө нь Монголын нүүдэлчдийн өвлөн уламжилсан хүн төрөлхтний шилдэг бүтээлүүд болох морин хуур, уламжлалт дээл хувцас, наадмын спорт, гэр барих уламжлалт урлагийг бэлгэдэн дэлгэнэ.'
        },
        center: {
          label: 'Есөн хөлт цагаан сүлд',
          description: 'Төрийн сүлд шүтээн',
          title: 'Есөн хөлт цагаан сүлд',
          content: 'Есөн хөлт цагаан сүлд нь Монгол төрийн сүлд шүтээн бөгөөд амар амгаланг бэлгэддэг. Цагаан морины дэл, сүүлний хялгасаар бүтээгдсэн энэхүү сүлд нь улс үндэстний бүрэн эрхт байдлыг илэрхийлдэг.'
        },
        loading: 'Тал нутгийг ачаалж байна...',
        instructions: 'Чирч эргүүлнэ үү • Гүйлгэж томруулна уу'
      }
    }
  },
  tr: {
    translation: {
      nav: {
        careers: 'Kariyer',
        home: 'Ana Sayfa',
        about: 'Hakkımızda',
        events: 'Etkinlikler',
        membership: 'Üyelik',
        news: 'Haberler',
        gallery: 'Galeri',
        impact: 'Bağış',
        contact: 'İletişim',
        signIn: 'Giriş Yap',
        signOut: 'Çıkış Yap',
        mongolian: 'Moğol',
        center: 'Merkezi',
        location: 'Viyana • Avusturya',
        admin: 'Yönetici',
        member: 'Üye',
        heritage: 'Kültürel Miras'
      },
      common: {
        locale: 'tr-TR',
        back: 'Geri',
        loading: 'Yükleniyor...',
        register: 'Şimdi Kaydol',
        or: 'veya',
        error: {
          signIn: 'Giriş yapılamadı. Lütfen açılır pencerelerin engellenip engellenmediğini kontrol edin.',
          server: 'Sunucu hatası: {{status}}',
          checkout: 'Sunucudan ödeme adresi alınamadı',
          unexpected: 'Beklenmedik bir hata oluştu. Lütfen tekrar deneyin.'
        }
      },
      hero: {
        tag: 'Viyana • Avusturya',
        title: 'Viyana\'daki Moğol Kültür &',
        titleItalic: 'Topluluk Merkezi',
        subtitle: 'Avusturya Moğol Merkezi\'nin resmi platformuna hoş geldiniz. Kültürel mirasımızı korumak ve Avusturya\'daki güçlü topluluk bağlarını geliştirmek amacıyla kurulmuş kar amacı gütmeyen bir sivil toplum kuruluşuyuz. Bu web sitesi aracılığıyla girişimlerimizi inceleyebilir, yaklaşan etkinlikler hakkında bilgi edinebilir ve projemizin gelişimini takip edebilirsiniz.',
        ctaEvents: 'Etkinlikleri Keşfet',
        ctaImpact: 'Misyonumuz',
        ctaStory: 'Mirasımız',
        established: 'Kuruluş yılı'
      },
      pillars: {
        title: 'Stratejik Sütunlar',
        community: {
          title: 'Topluluk Katılımı',
          desc: 'Moğol profesyonellerin, öğrencilerin ve yerel Avusturyalı ortakların bağlantı kurup iş birliği yaptığı seçkin bir ağ geliştirmek.'
        },
        arts: {
          title: 'Kültürel Diplomasi',
          desc: 'Avrupa\'daki yüksek profilli, kültürler arası sergiler aracılığıyla hem geleneksel hem de çağdaş Moğol sanatını ön plana çıkarmak.'
        },
        impact: {
          title: 'Sürdürülebilir Etki',
          desc: 'Avusturya ve Moğolistan\'daki hedeflenen hayırseverlik girişimleri aracılığıyla anlamlı bir sosyal değişim ve sivil dayanışma sağlamak.'
        }
      },
      careers: {
        tag: 'Bize katılın',
        title: 'Kariyer',
        intro: 'Avusturya Moğol Merkezi\'nde çalışın veya gönüllü olun ve Avusturya ile Moğolistan arasında köprüler kurmamıza yardım edin.',
        openRoles: 'Açık pozisyonlar',
        noRoles: 'Şu anda açık pozisyon bulunmuyor.',
        noRolesHint: 'Lütfen yakında tekrar bakın veya iletişim sayfamız üzerinden kendinizi tanıtın.',
        openAppTitle: 'Açık başvuru',
        openAppText: 'Uygun bir pozisyon göremediniz mi? Nasıl katkıda bulunmak istediğinizi bize yazın.',
        openAppCta: 'İletişime geçin',
        viewRole: 'Pozisyonu gör',
        deadline: 'Son başvuru',
        apply: 'Hemen başvurun',
        back: 'Tüm pozisyonlar',
        aboutRole: 'Pozisyon hakkında',
        requirements: 'Gereksinimler',
        closed: 'Bu pozisyon artık açık değil.',
        loadError: 'Pozisyonlar yüklenemedi. Lütfen daha sonra tekrar deneyin.',
        form: {
          title: 'Bu pozisyona başvurun',
          name: 'Ad soyad',
          email: 'E-posta',
          phone: 'Telefon (isteğe bağlı)',
          linkedin: 'LinkedIn veya portfolyo (isteğe bağlı)',
          cv: 'Özgeçmiş bağlantınız',
          cvHelp: 'Google Drive, Dropbox veya LinkedIn gibi bir bağlantı paylaşın.',
          message: 'Neden ilgileniyorsunuz?',
          consent: 'Verilerimin bu başvuruyu işlemek için kullanılmasını kabul ediyorum.',
          submit: 'Başvuruyu gönder',
          sending: 'Gönderiliyor...',
          successTitle: 'Başvuru gönderildi',
          successText: 'Teşekkürler. Başvurunuzu aldık ve size dönüş yapacağız.',
          error: 'Başvurunuz gönderilemedi. Lütfen tekrar deneyin.'
        }
      },
      collab: {
        tag: 'Ortaklık',
        titleNormal: 'Bir sonraki bölümü ',
        titleItalic: 'birlikte yazalım',
        desc: 'Kültürün Avusturya ile Moğolistan arasında kalıcı köprüler kurduğuna inanan ortakları, kurumları ve bireyleri aramızda görmekten memnuniyet duyarız.',
        institutions: { title: 'Kurumlar', text: 'Büyükelçilikler, üniversiteler ve kültür kuruluşları: ortak programlar, değişim ve etkinlikler.' },
        businesses: { title: 'İşletmeler', text: 'Avusturya ve Moğolistan ile bağlantısı olan şirketler: ağ kurma, görünürlük ve sponsorluk.' },
        individuals: { title: 'Bireyler', text: 'Öğrenciler, profesyoneller ve gönüllüler: topluluğumuza, etkinliklerimize ve projelerimize katılın.' },
        learnMore: 'Daha fazla bilgi',
        ctaPartner: 'Ortak olun',
        ctaMember: 'Üye olun'
      },
      legacy: {
        title: 'İş Birliği',
        titleItalic: 'Çağrısı',
        quote: 'En büyük mirasların birlikte inşa edildiğine inanıyoruz. Avusturya ve Moğolistan arasında dinamik, iş birliğine dayalı bir köprü kurmak için yenilikçileri, kültürel liderleri ve kuruluşları ortak olmaya davet ediyoruz.',
        archery: 'Ortaklık',
        tradition: 'Birlik',
        horsemanship: 'Yenilik',
        freedom: 'Gelecek',
        wrestling: 'Değişim',
        strength: 'Büyüme',
        wisdom: 'Vizyon',
        heritage: 'Etki'
      },
      highlight: {
        tag: 'Öne Çıkan',
        title: 'Kültür Festivali:',
        titleItalic: 'Bozkırın Yankıları',
        desc: 'Moğol müziği, geleneksel dansı ve mutfak lezzetleriyle dolu sürükleyici bir hafta sonu için bize katılın. Moğolistan\'ın zengin mirasını tam olarak burada, Viyana\'da deneyimleyin.',
        date: '15-17 Haziran 2026',
        nextEvent: 'Sıradaki Etkinlik',
        audience: 'Tüm topluluk üyelerine açık',
        cta: 'Tüm Etkinlikleri Görüntüle'
      },
      impactCta: {
        title: 'Kültürümüzü birlikte yaşatalım',
        desc: 'Zamanınız, becerileriniz ya da desteğiniz; dilimizi aktarmamıza, bayramlarımızı kutlamamıza ve Viyana’da insanları bir araya getirmemize yardım eder.',
        cta: 'Nasıl yardım edebilirsiniz'
      },
      homeMembership: {
        tag: 'Resmi Üyelik',
        titleNormal: 'Topluluğumuza ',
        titleItalic: 'Üye Olun',
        desc: 'Avusturya ve Moğolistan\'ı birbirine bağlayan, büyüyen bir platforma katılın. Seçkin bir ağa, özel kültürel etkinliklere ve üst düzey ikili fırsatlara erişim kazanın.',
        btnApply: 'Üye Ol',
        btnExplore: 'Avantajları Keşfet',
        slides: {
          professional: {
            title: 'Profesyonel Topluluk',
            benefit1: 'Uluslararası ağ erişimi',
            benefit2: 'Özel etkinlik davetiyeleri',
            benefit3: 'Öncelikli forum kaydı',
            benefit4: 'Kültürel ve profesyonel değişim'
          },
          student: {
            title: 'Öğrenci Üyeliği',
            benefit1: 'Gençlik ağına erişim',
            benefit2: 'Mentörlük fırsatları',
            benefit3: 'İndirimli etkinlik biletleri',
            benefit4: 'Kariyer geliştirme desteği'
          },
          institutional: {
            title: 'Kurumsal Ortak',
            benefit1: 'Marka görünürlüğü',
            benefit2: 'Özel B2B tanıştırmaları',
            benefit3: 'Ortak etkinlik düzenleme fırsatları',
            benefit4: 'Stratejik danışmanlık erişimi'
          }
        }
      },
      about: {
        tag: 'Hikayemiz',
        story: 'Hikayemiz &',
        mission: 'Vizyonumuz',
        bridging: 'Bizim',
        cultures: 'Hikayemiz',
        founded: 'Viyana\'da kurulan Avusturya Moğol Merkezi, ikili kültürel değişim, diplomatik ilişkiler ve sosyoekonomik dayanışma için seçkin bir platform oluşturma stratejik vizyonundan doğmuştur.',
        heritage: 'Stratejimiz',
        hubTitle: 'İkili Mükemmeliyet Merkezi',
        hubDesc1: 'Avrupa\'nın kalbinden faaliyet gösteren STK\'mız, Moğol mirasını Avrupa inovasyonu ile birleştiren dinamik bir bağ görevi görmektedir. Etkili ağ oluşturma, kültürel gösterimler ve ortak girişimleri kolaylaştırıyoruz.',
        hubDesc2: 'Portföyümüz; Avusturya ile Moğolistan arasında uzun vadeli ortaklıkları teşvik etmek için tasarlanmış yönetici düzeyinde ağ oluşturma sempozyumlarını, çağdaş kültürel diplomasi etkinliklerini ve akademik çalıştayları kapsamaktadır.',
        hubDesc3: 'Kültürü, karşılıklı güvenin nihai temeli olarak görüyoruz. Moğol geleneklerini Avrupa bağlamlarıyla bütünleştirerek, hem kültürel zenginleşme hem de stratejik büyüme sağlayan ittifaklar tasarlıyoruz.',
        vision: {
          title: 'Stratejik Vizyonumuz',
          desc: 'Karşılıklı saygı, kültürel çeşitlilik ve sarsılmaz stratejik ortaklıklar üzerine kurulu bir geleceği ilerleterek Avusturya ve Moğol çıkarlarını birbirine bağlayan nihai köprü olmak.'
        },
        values: {
          tag: 'Temel İlkeler',
          title: 'Değerlerimiz',
          desc: 'Dürüstlük, kültürel diplomasi, kurumsal sorumluluk ve sanatsal mükemmeliyet, yönettiğimiz her stratejik girişimi şekillendirir.'
        },
        impact: {
          title: 'Etkimiz',
          desc: 'Bağış girişimlerimiz aracılığıyla, hem Viyana\'da yerel düzeyde hem de Moğolistan\'ın uçsuz bucaksız coğrafyasında anlamlı amaçları destekliyoruz.'
        },
        team: {
          tag: 'Liderlik',
          title: 'Ekibimiz',
          quote: '"Avrupa\'daki Moğol mirasının korunması ve tanıtılmasına kendini adamış profesyoneller."',
          roles: {
            director: 'Kurucu Ortak',
            manager: 'Kurucu Ortak',
            outreach: 'Topluluk İlişkileri',
            delger: 'Kurucu ve Genel Müdür'
          }
        },
        benefitsSection: {
          tag: 'Misyon ve Avantajlar',
          title: 'Neden ağımıza katılmalısınız?',
          desc: 'Küresel ticaret odalarının modelini izleyen Avusturya Moğol Merkezi; bağlantı kurmak, öğrenmek ve büyümek için benzersiz fırsatlar sunar. Misyonumuz, topluluğumuza somut faydalar sağlarken Avusturya ve Moğolistan arasında güçlü ikili ilişkiler geliştirmektir.',
          items: {
            networking: {
              title: 'Ağ Oluşturma ve Bağlantılar',
              desc: 'Üst düzey bir ağ oluşturma ortamında Moğol profesyoneller, kültürel elçiler ve Avusturyalı ortaklarla kalıcı ilişkiler kurun.'
            },
            events: {
              title: 'Özel Etkinlikler',
              desc: 'Kültür festivallerimize, kapalı kapılar ardındaki çalıştaylarımıza ve VIP toplantılarımıza halka açıklanmadan önce öncelikli erişim sağlayın.'
            },
            visibility: {
              title: 'Görünürlük ve Tanıtım',
              desc: 'Kültürel mirasla uyumlu projelerinizi veya ticari girişimlerinizi dijital platformlerimiz ve topluluk etkinliklerimiz aracılığıyla sergileyin.'
            },
            insights: {
              title: 'Kültürel Bilgiler',
              desc: 'Moğol tarihi, modern gelişmeler ve ekonomik ilişkiler hakkında derin, uzman düzeyinde bilgiler edinin.'
            },
            advocacy: {
              title: 'Hak Savunuculuğu ve Temsil',
              desc: 'Moğol diasporasını desteklemek ve adil, kültürel açıdan saygılı politikaları teşvik etmek için sesinizi ortak çabamıza katın.'
            },
            mentorship: {
              title: 'Mentörlük',
              desc: 'Orta Avrupa\'da rehberlik, kariyer gelişimi ve entegrasyon desteği için deneyimli profesyonellerle bağlantı kurun.'
            }
          }
        },
        join: {
          tag: 'Ailemize Katılın',
          title: 'Topluluğumuza',
          titleItalic: 'Üye Olun',
          desc: 'Yolculuğumuza katılacak tutkulu insanlar arıyoruz. Birlikte fark yaratalım!',
          form: {
            name: 'Adınız',
            email: 'E-posta Adresiniz',
            reason: 'Bize neden katılmak istiyorsunuz?',
            submit: 'Katılım Başvurusu Gönder'
          }
        }
      },
      events: {
        tag: 'Takvim',
        title: 'Etkinliklerimiz',
        titleItalic: '',
        subtitle: 'Kültür festivallerinden eğitici çalıştaylara kadar, Moğol mirasını kutlamak ve deneyimlemek için bize katılın.',
        register: 'Şimdi Kaydol',
        nextUpcoming: 'Sıradaki Etkinlik',
        viewDetails: 'Detayları Görüntüle',
        price: 'Ücret',
        date: 'Tarih',
        time: 'Saat',
        location: 'Konum',
        category: 'Kategori',
        tba: 'Açıklanacak',
        vienna: 'Viyana',
        defaultCategory: 'Etkinlik',
        bespoke: {
          title: 'Özel',
          titleItalic: 'Kültürel Deneyimler',
          desc: 'Moğol mirasıyla daha derin bir bağ kurmak isteyen kuruluşlar ve bireyler için özel kültürel danışmanlık ve kişiye özel etkinlik planlaması sunuyoruz.',
          cta: 'Özel Bilgi Alın'
        },
        details: {
          notFound: 'Etkinlik bulunamadı',
          back: 'Etkinliklere Geri Dön',
          category: 'Kültürel Etkinlik',
          date: 'Tarih',
          time: 'Saat',
          location: 'Konum',
          included: 'Neler Dahil',
          fee: 'Kayıt Ücreti',
          cta: 'Yerinizi Ayırtın'
        }
      },
      news: {
        tag: 'Dergi',
        title: 'Görüşler &',
        titleItalic: 'Gelişmeler',
        subtitle: 'Topluluk faaliyetlerimiz, kültürel görüşlerimiz ve kurumsal güncellemelerimiz hakkında bilgi sahibi olun.',
        readMore: 'Devamını Oku',
        readFull: 'Haberin Tamamını Oku',
        featured: 'Öne Çıkan',
        update: 'Güncelleme',
        noNews: 'Şu anda dergi yazısı bulunamadı.',
        tagline: 'Avusturya\'daki Moğol topluluğundan haberler',
        latest: 'Son Haberler',
        moreNews: 'Diğer haberler',
        postedOn: 'Yayınlanma tarihi',
        ourVoice: 'Sesimiz',
        featuredNews: 'Öne Çıkan Haberler',
        allNews: 'Tüm Haberler',
        readStory: 'Haberi Oku',
        featuredTag: 'Öne Çıkan',
        featuredEvent: 'Öne Çıkan Etkinlik',
        newsletter: {
          title: 'Haberdar',
          titleItalic: 'Olun',
          desc: 'Avusturya ve Moğolistan\'ın kültürel ve ekonomik ortamına dair özel bilgiler için üç aylık dergimize abone olun.',
          placeholder: 'E-posta Adresi',
          cta: 'Abone Ol',
          success: 'Teşekkürler! Bültenimize abone oldunuz.',
          error: 'Aboneliğiniz kaydedilemedi. Lütfen daha sonra tekrar deneyin veya info@mongoliancenter.org adresine yazın.'
        },
        details: {
          back: 'Tüm haberlere dön',
          notFound: 'Bu haber bulunamadı.'
        }
      },
      gallery: {
        back: 'Galeriye dön',
        tag: 'Sergi',
        title: 'Görsel',
        titleItalic: 'Miras',
        subtitle: 'Moğol sanatı, fotoğrafçılığı ve geleneksel el sanatlarından oluşan küratörlü bir koleksiyonu keşfedin.',
        all: 'Tüm Eserler',
        ourVision: 'Vizyonumuz',
        featuredGallery: 'Öne Çıkan Galeri',
        allGallery: 'Tüm Galeri',
        viewCapture: 'Görüntüle',
        painting: 'Resim',
        photography: 'Fotoğraf',
        crafts: 'El Sanatları',
        traditional: 'Geleneksel',
        contemporary: 'Çağdaş',
        crossCultural: 'Kültürler Arası',
        viewArtwork: 'Sanat Eserini Görüntüle',
        by: 'Sanatçı:',
        submission: {
          title: 'Vizyonunuzu',
          titleItalic: 'Sergileyin',
          desc: 'Fiziksel ve dijital sergilerimizde yer alacak yetenekli sanatçılar arıyoruz. Çalışmalarınızı uluslararası topluluğumuzla paylaşın.',
          cta: 'Portfolyo Gönder'
        },
        artworks: {
          spirit: { title: 'Bozkırın Ruhu', artist: 'Bat-Erdene B.' },
          nomad: { title: 'Göçebenin Yolculuğu', artist: 'Saran G.' },
          vienna: { title: 'Viyana Mavisi', artist: 'Enkhmaa T.' },
          sky: { title: 'Sonsuz Gökyüzü', artist: 'Ochir P.' },
          gobi: { title: 'Altın Gobi', artist: 'Tsolmon D.' },
          urban: { title: 'Kent Göçebesi', artist: 'Zorigoo S.' }
        }
      },
      impact: {
        tag: 'Desteğiniz',
        title: 'Bağış',
        titleItalic: 'Yapın',
        subtitle: 'Temelimizde etki odaklıyız. Bağış girişimlerimiz aracılığıyla dayanışma, kültürel değişim ve sosyal sorumluluk ruhunu teşvik ediyoruz.',
        totalImpact: '2026\'daki Toplam Etki',
        initiatives: {
          tag: 'Temel',
          title: 'Girişimler',
          desc: 'Çalışmalarımız, sürdürülebilir büyümeyi ve kültürel anlayışı teşvik eden üç stratejik sütuna odaklanmaktadır.',
          preservation: 'Kültürel Koruma',
          preservationDesc: 'Avrupa genelinde geleneksel Moğol sanatlarını, müziğini ve dil programlarını desteklemek.',
          bridge: 'Ekonomik Köprü',
          bridgeDesc: 'Avusturya ve Moğol işletmeleri arasındaki ticaret ve yatırım fırsatlarını kolaylaştırmak.',
          exchange: 'Eğitim Değişimi',
          exchangeDesc: 'Akademik iş birliği ve öğrenci değişim programları için yollar oluşturmak.'
        },
        donate: 'Şimdi Bağış Yapın',
        goal: 'Hedef',
        stats: {
          events: 'Kültürel Etkinlikler',
          members: 'Topluluk Üyeleri',
          scholarships: 'Verilen Burslar',
          partnerships: 'İş Ortaklıkları'
        },
        more: {
          tag: 'Yardım etmenin diğer yolları',
          title: 'Destek olmanın birçok yolu var',
          desc: 'Bağış yalnızca bir yoldur. Zamanınızı, becerilerinizi veya çevrenizi de paylaşabilirsiniz.',
          w1Title: 'Üye olun',
          w1Desc: 'Topluluğa katılın ve çalışmalarımızı yıl boyunca destekleyin.',
          w1Cta: 'Üyeliğe bakın',
          w2Title: 'Gönüllü olun veya katılın',
          w2Desc: 'Etkinliklerimizde ve projelerimizde zamanınızı ve becerilerinizi paylaşın.',
          w2Cta: 'Fırsatlara bakın',
          w3Title: 'Ortağımız olun',
          w3Desc: 'Kuruluşlar ve şirketler projeleri ve etkinlikleri bizimle birlikte destekleyebilir.',
          w3Cta: 'İletişime geçin',
          w4Title: 'Banka havalesi',
          w4Desc: 'Doğrudan bağış yapmak mı istiyorsunuz? Bize yazın, banka bilgilerimizi gönderelim.',
          w4Cta: 'E-posta gönderin',
          explore: 'Daha fazla'
        },
        trust: {
          tag: 'Şeffaflık',
          title: 'Kim olduğumuz konusunda açığız',
          desc: 'Viyana\'da kayıtlı, kar amacı gütmeyen bir derneğiz. Kayıt bilgilerimiz, yönetişimimiz ve iletişim bilgilerimiz herkese açıktır.',
          cta: 'Yönetişimi okuyun',
          cta2: 'Künye',
          cardTitle: 'Kayıtlı dernek',
          nameLabel: 'Ad',
          addressLabel: 'Adres'
        },
        donation: {
          tag: 'Misyonumuzu Destekleyin',
          title1: 'Evden uzakta,',
          title2: 'bir parça',
          title3: 'ev',
          title4: '',
          mainDesc: 'Bozkırdan uzakta çocuklarımız Moğol yazısını öğreniyor, büyüklerimiz şarkılarını aktarıyor, ailelerimiz Naadam ve Tsagaan Sar\'ı birlikte kutluyor. Bağışınız bu topluluğu Avusturya\'da yaşatır.',
          impactNote: 'Her bağış, Avusturya\'daki Moğolca derslerini, kültürel kutlamaları ve topluluk buluşmalarını destekler.',
          taxNote: 'Avusturya Moğol Merkezi, kayıtlı ve kar amacı gütmeyen bir dernektir (ZVR 1673049268).',
          chooseAmount: 'Bir Tutar Seçin',
          oneTime: 'Tek seferlik katkı',
          pendingTag: 'Hazırlanıyor',
          pendingTitle: 'Çevrimiçi bağış yakında',
          pendingText: 'Derneğimizin kendi bağış hesabını açıyoruz. Hesap hazır olana kadar çevrimiçi bağış yapılamaz.',
          pendingAsk: 'Başka bir şekilde yardımcı olmak veya hazır olduğunda haber almak ister misiniz? Bize yazın.',
          pendingCta: 'E-posta gönderin',
          small: 'Bir çocuk için eğitim materyali sağlar.',
          medium: 'Topluluk için kültürel bir çalıştayı destekler.',
          large: 'Geleneksel eserlerin korunmasını finanse eder.',
          extra: 'Büyük bir kültürel değişim etkinliğine sponsor olur.',
          customPlaceholder: 'Başka bir tutar girin',
          customCta: 'Bu Tutarı Bağışla',
          secure: 'PayPal ile güvenli ödeme',
          invalidAmount: 'Lütfen geçerli bir tutar girin.',
          successTitle: 'Desteğiniz İçin Teşekkür Ederiz!',
          successDesc: 'Katkınız gerçek bir fark yaratıyor.',
          gives: 'Bağışınız bize şunlarda yardımcı olur',
          g1: 'Çocuklara Moğol dilini ve yazısını öğretmek',
          g2: 'Naadam, Tsagaan Sar ve diğer gelenekleri birlikte kutlamak',
          g3: 'Viyana\'da misafirperver bir topluluk alanını açık tutmak',
          giveBtn: '€{{amount}} bağışla',
          thanks: 'Баярлалаа. Hepimizden teşekkürler.'
        }
      },
      membershipPage: {
        hero: {
          tag: 'Üyelik',
          titleNormal: 'Topluluğumuza ',
          titleItalic: 'Üye Olun',
          subtitle: 'Kültür, eğitim, iş dünyası ve uluslararası iş birliği yoluyla Avusturya ve Moğolistan\'ı birbirine bağlayan büyüyen bir platforma katılın.',
          btnIndividual: 'Bireysel Üyelik',
          btnInstitutional: 'Kurumsal Üyelik'
        },
        benefits: {
          tag: 'Avantajlarınız',
          titleNormal: 'Üye olun ve sunulan ',
          titleItalic: 'avantajlardan',
          titleSuffix: ' yararlanın',
          desc: 'Özel fırsatların kapısını açın ve Avusturya ile Moğolistan\'ı bağlayan seçkin bir ikili ağın parçası olun.',
          btnPlans: 'Üyelik Seviyelerini Gör',
          feature1: {
            title: 'Ağ oluşturma fırsatları ve etkinlikler',
            desc: 'Özel forumlarımız, kültürel gecelerimiz ve ağ oluşturma resepsiyonlarımız aracılığıyla profesyoneller, diplomatlar ve iş liderleriyle bağlantı kurun.'
          },
          feature2: {
            title: 'Kapsamlı bilgilere erişim',
            desc: 'İkili ilişkiler, kültürel gelişmeler ve ekonomik fırsatlar hakkında ayrıntılı bilgilerle güncel kalın.'
          },
          feature3: {
            title: 'Büyükelçiliğe ve karar vericilere erişim',
            desc: 'Viyana\'daki Moğolistan Büyükelçiliği\'ne ve her iki ülkedeki üst düzey siyasi karar vericilere doğrudan kanallar.'
          },
          feature4: {
            title: 'Savunuculuk ve Temsil',
            desc: 'Moğol-Avusturya topluluğunun iş ve kültür alanlarındaki çıkarlarını temsil eden ortak bir ses.'
          },
          feature5: {
            title: 'Ve çok daha fazlası...',
            desc: 'Mentörlük programlarından ortak girişimlere ve topluluk projelerine öncelikli erişime kadar.'
          }
        },
        process: {
          titleNormal: 'Nasıl ',
          titleItalic: 'Başvurulur',
          desc: 'Avusturya Moğol Merkezi\'ne katılmak, topluluğumuzun canlı ve aktif kalmasını sağlamak için tasarlanmış basit bir süreçtir.',
          step1: {
            title: 'Başvuruyu Gönderin',
            desc: 'Çevrimiçi üyelik başvuru formunu bilgileriniz ve mesleki geçmişinizle doldurun.'
          },
          step2: {
            title: 'Yönetim Kurulu Değerlendirmesi',
            desc: 'Yönetim kurulumuz, değerlerimiz ve hedeflerimizle uyumu sağlamak için başvuruları aylık olarak değerlendirir.'
          },
          step3: {
            title: 'Aramıza hoş geldiniz!',
            desc: 'Onaylandıktan sonra, üyelik karşılama paketinizi alacak ve ağa erişim kazanacaksınız.'
          }
        },
        tiers: {
          titleNormal: 'Üyelik ',
          titleItalic: 'Seviyeleri',
          desc: 'Hedeflerinize ve kurumsal yapınıza en uygun katılım düzeyini seçin.',
          annual: 'Yıllık',
          free: 'Ücretsiz',
          custom: 'Özel',
          hours: '/ yıl',
          payLater: 'Şimdi başvurabilirsiniz, ancak lütfen henüz ödeme yapmayın. Derneğin kendi banka hesabı açıldığında size yazacağız.',
          under25: '/ 25 yaş altı',
          recommended: 'Önerilen',
          student: {
            name: 'Öğrenci ve Gençlik',
            desc: '25 yaşın altındaki öğrenciler ve gençler için tamamen ücretsiz yıllık üyelik.',
            cta: 'Ücretsiz Üyeliği Etkinleştir',
            benefits: [
              'Ücretsiz etkinlik katılımı (yılda 2 kez)',
              'Topluluk etkinliklerine erişim',
              'Öğrenciler için ağ oluşturma buluşmaları',
              'Bülten güncellemeleri',
            ]
          },
          professional: {
            name: 'Profesyonel',
            desc: 'Profesyoneller, girişimciler, akademisyenler ve yaratıcılar için.',
            cta: 'Profesyonel Üyelik İçin Başvur',
            benefits: [
              'Profesyonel ağa tam erişim',
              'İndirimli etkinlik biletleri',
              'Özel ağ oluşturma akşam yemekleri',
              'Forumlar için öncelikli kayıt',
              'Dizinde listelenme',
            ]
          },
          institutional: {
            name: 'Kurumsal',
            desc: 'Şirketler, üniversiteler, elçilikler, STK\'lar ve kuruluşlar için.',
            cta: 'Kurumsal Üyelik İçin Başvur',
            benefits: [
              'En fazla 5 delege üyeliği',
              'Ortak olarak logonuzun yer alması',
              'Ortak etkinlik düzenleme fırsatları',
              'B2B/B2G eşleştirme desteği',
              'Öne çıkan dizin profili'
            ]
          }
        },
        partners: {
          tag: 'Ortaklarımız',
          title: 'Şirket ve Kurum Ortaklarımız',
          desc: 'İkili ilişkileri, kültürel değişimi ve sürdürülebilir büyümeyi teşvik etmeyi taahhüt eden seçkin bir kuruluşlar ağına katılın.'
        },
        directory: {
          titleNormal: 'Topluluğumuzu ',
          titleItalic: 'Keşfedin',
          desc: 'Üyelerimiz öğrencilerden diplomatlara, sanatçılardan kurumsal liderlere kadar uzanmaktadır. Avusturya-Moğolistan ağında kimlerin etki yarattığını görmek için dizinimize göz atın.',
          cta: 'Üyeler Dizinini Görüntüle'
        },
        finalCta: {
          titleNormal: 'Avusturya–Moğolistan ',
          titleItalic: 'Ağına Katılın',
          desc: 'Kültürel değişim, mesleki iş birliği ve uluslararası bağlantı platformunun bir parçası olun.',
          cta: 'Üyelik İçin Başvur'
        },
        form: {
          signInRequired: 'Giriş Yapılması Gerekir',
          loginDesc: '{{tier}} üyeliğine başvurmak için Google Hesabınızla giriş yapmış olmanız gerekir.',
          signInBtn: 'Google ile Giriş Yap',
          backBtn: 'İptal Et ve Geri Dön',
          submittedTitle: 'Form Gönderildi!',
          submittedDesc: 'Başvurduğunuz için teşekkür ederiz. Üyeliklerin yönetim kurulumuz tarafından manuel olarak onaylanması gerektiğinden, durumunuz şu anda İnceleme Bekliyor olarak ayarlanmıştır.',
          submittedStudentTip: 'Öğrenci ve Gençlik seviyesine başvurduysanız, onaylanıp aktif hale geldikten sonra yılda iki kez etkinliklere ücretsiz kaydolabilirsiniz!',
          profileBtn: 'Profile Git',
          tiersBtn: 'Üyelik Seviyeleri',
          backToMemberships: 'Üyeliklere Geri Dön',
          applyTitle: '{{tier}} Başvurusu',
          subtitleText: 'Avusturya-Moğolistan Topluluk Ağı',
          errAge: 'Öğrenci ve Gençlik kategorisi yalnızca 25 yaşın altındaki bireyler içindir. Şu anda {{age}} yaşındasınız. Lütfen bunun yerine Profesyonel kategorisine başvurun.',
          errSubmit: 'Lütfen göndermeden önce form sorunlarını çözün.',
          errGeneric: 'Başvuru gönderilemedi.',
          statusPending: 'Başvuru beklemede',
          statusApproved: 'Başvuru onaylandı',
          statusRejected: 'Başvuru reddedildi',
          pendingDesc: '{{tier}} üyeliği için başvurunuzu aldık. Ekibimiz başvurunuzu şu anda elle inceliyor. Tamamlandığında bilgilendirileceksiniz.',
          approvedDesc: '{{tier}} üyeliği için başvurunuz onaylandı! Profiliniz sistemde başarıyla güncellendi.',
          rejectedDesc: '{{tier}} üyeliği için başvurunuzu işleme aldık. Maalesef şu anda onaylanamadı. Destek için lütfen bizimle iletişime geçin.',
          appSummary: 'Başvuru Özeti',
          requestedTier: 'Talep Edilen Seviye',
          submittedOn: 'Gönderilme Tarihi',
          applicantName: 'Başvuru Sahibi Adı',
          myProfile: 'Profilime Git',
          browseMemberships: 'Üyeliklere Göz At',
          secContact: '1. İletişim Bilgileri',
          labelFirstName: 'Adı',
          labelLastName: 'Soyadı',
          labelEmail: 'Google E-posta Adresi (Bağlı)',
          labelPhone: 'Telefon Numarası',
          labelGender: 'Cinsiyet',
          labelDob: 'Doğum Tarihi',
          labelNationality: 'Uyruk',
          genderMale: 'Erkek',
          genderFemale: 'Kadın',
          genderOther: 'Diğer',
          genderPreferNotToSay: 'Belirtmek istemiyorum',
          secCredentials: '2. {{tier}} Bilgileri',
          labelSchool: 'Okul / Üniversite',
          labelStudentId: 'Öğrenci Numarası',
          labelOrgName: 'Kuruluş / Şirket Adı',
          labelPosition: 'Mevcut Görev Unvanı / Pozisyon',
          labelLinkedin: 'LinkedIn / Profesyonel Web Sitesi Adresi',
          labelInstName: 'Kurumun / Kuruluşun Adı',
          labelWebsite: 'Resmi Web Sitesi Bağlantısı',
          secMotivation: '3. Motivasyon Beyanı',
          labelMotivation: 'Bize Avusturya-Moğolistan kültürel veya ticari alışverişine olan ilginiz ve katılma motivasyonunuz hakkında bilgi verin',
          placeholderMotivation: 'Lütfen topluluk ağından ne gibi bir değer getirmek ve elde etmek istediğinizi kısaca açıklayın.',
          submitBtn: 'Üyelik Başvurusunu Gönder'
        }
      },
      footer: {
        desc: 'Avusturya Moğol Merkezi, ikili kültürel diplomasiye, topluluk katılımına ve güçlü ortaklıklar yoluyla Moğol mirasının korunmasına adanmış bir sivil toplum kuruluşudur.',
        navTitle: 'Sayfalar',
        legalTitle: 'Yasal',
        privacy: 'Gizlilik Politikası',
        terms: 'Kullanım Koşulları',
        imprint: 'Künye',
        governance: 'Yönetişim',
        copyright: '© {{year}} Avusturya Moğol Merkezi.',
        vienna: 'Viyana',
        ulaanbaatar: 'Ulanbator'
      },
      contactPage: {
        tag: 'İletişim',
        title: 'Sizden haber',
        titleItalic: 'almak isteriz',
        intro: 'Etkinlikler, üyelik, gönüllülük veya bir ortaklık hakkında sorularınız mı var? Bize yazın, en kısa sürede yanıtlayalım.',
        visit: 'Bizi ziyaret edin',
        maps: 'Google Maps\'te aç',
        email: 'E-posta',
        phone: 'Telefon',
        formTitle: 'Bize mesaj gönderin',
        formIntro: 'Formu doldurun, mesajınız doğrudan ekibimize ulaşır.',
        firstName: 'Ad',
        lastName: 'Soyad',
        yourEmail: 'E-posta adresi',
        topic: 'Konu nedir?',
        message: 'Mesajınız',
        messagePh: 'Size nasıl yardımcı olabiliriz?',
        newsletter: 'Bana bülten de gönderin',
        consent: 'Formu göndererek bilgilerinizi yalnızca size yanıt vermek için kullanmamızı kabul edersiniz. Bkz.',
        send: 'Mesaj gönder',
        sending: 'Gönderiliyor…',
        success: 'Teşekkürler! Mesajınız gönderildi. En kısa sürede size döneceğiz.',
        error: 'Üzgünüz, mesajınız gönderilemedi. Lütfen tekrar deneyin veya info@mongoliancenter.org adresine yazın.',
        t1: 'Genel soru',
        t2: 'Üyelik',
        t3: 'Etkinlikler',
        t4: 'Gönüllülük ve kariyer',
        t5: 'Ortaklıklar ve sponsorluk',
        t6: 'Basın ve medya',
        nameTitle: 'Gizlilik Politikası'
      },
      contact: {
        tag: 'İletişime Geçin',
        title: 'Bizimle Ortak',
        titleItalic: 'Olun',
        subtitle: 'İş birliği yapmak, bir girişime sponsor olmak veya kültürel ve ekonomik fırsatları keşfetmek mi istiyorsunuz? Viyana\'daki yönetim ekibimizle doğrudan iletişime geçin.',
        info: {
          location: 'Genel Merkez',
          vienna: 'Viyana, Avusturya',
          hub: 'Kültürel ve Ticari Merkez',
          email: 'Yönetim Ekibi İletişimi',
          phone: 'Doğrudan Hat',
          hours: 'Pzt-Cum, 10:00 - 18:00',
          quote: '"Anlamlı diyaloglar ve yüksek değerli sürdürülebilir ortaklıklar aracılığıyla pazarları ve kültürleri birbirine bağlıyoruz."'
        },
        form: {
          title: 'Bir Ortaklık Başlatın',
          firstName: 'Adı',
          lastName: 'Soyadı',
          email: 'İş E-postası',
          subject: 'İlgi Alanı',
          message: 'Öneri / Talep',
          send: 'Talep Gönder',
          placeholders: {
            firstName: 'Ahmet',
            lastName: 'Yılmaz',
            email: 'ahmet@sirket.com',
            message: 'Karşılıklı etki yaratmak için nasıl ortaklık kurabiliriz?'
          },
          subjects: {
            general: 'Genel Talep',
            investment: 'Yatırım Fırsatları',
            cultural: 'Kültürel Ortaklıklar',
            events: 'Etkinlik İş Birliği'
          }
        },
        success: 'Talebiniz alınmıştır. Ekibimiz en kısa sürede sizinle iletişime geçecektir.',
        error: 'Talep gönderilemedi. Lütfen tekrar deneyin veya doğrudan bizimle iletişime geçin.'
      },
      cookies: {
        title: 'Çerezler',
        description: 'Sitenin çalışması ve nasıl kullanıldığını anlamak için çerez kullanıyoruz.',
        policy: 'Gizlilik Politikası',
        settings: 'Ayarlar',
        reject: 'Reddet',
        accept: 'Kabul et',
        preferences: 'Veri Tercihleri',
        save: 'Tercihleri Kaydet',
        essential: 'Gerekli',
        essentialDesc: 'Sitenin güvenli bir şekilde çalışması için gereklidir.',
        analytics: 'Analizler',
        analyticsDesc: 'Ziyaretçi davranışlarını anlamamıza yardımcı olur.',
        marketing: 'Pazarlama',
        marketingDesc: 'Kültürel etkinlik tanıtımı için kullanılır.'
      },
      marquee: {
        next: 'Sıradaki Etkinlik'
      },
      diorama: {
        ger: {
          label: 'Ger (Yurt)',
          title: 'Ger (Yurt)',
          content: 'Geleneksel Moğol evi olan ger (yurt), deri veya keçe ile kaplanmış, taşınabilir yuvarlak bir çadırdır. Atlar veya yaklar üzerinde kolayca sökülüp taşınabilecek şekilde tasarlanmış olup, bozkırın göçebe yaşam tarzına mükemmel uyum sağlar.'
        },
        play: {
          label: 'Şagai Oyunu',
          title: 'Şagai (Aşık Kemiği Oyunları)',
          content: 'Bozkırdaki çocuklar genellikle koyun veya keçilerin temizlenmiş ve parlatılmış aşık kemikleri olan "şagai" kullanarak oyunlar oynardı. Bu oyunlar el becerisini geliştirir, göçebe kültürünün ve falcılığın önemli bir parçasıydı.'
        },
        herding: {
          label: 'Sürüler',
          title: 'Kımız & Hayvancılık',
          content: 'Hayvancılık bozkırın can damarıdır. Kısraklar sağılarak, uzun yolculuklarda savaşçıları ve aileleri zinde tutan, vitamin açısından zengin geleneksel bir içecek olan Kımız (fermente kısrak sütü) üretilir.'
        },
        training: {
          label: 'Üç Erkeksi Beceri',
          title: 'Üç Erkeksi Beceri',
          content: 'Güreş (Bökh), okçuluk ve binicilik, "Üç Erkeksi Beceri" (Eriin Gurvan Naadam) olarak bilinir. Bu askeri disiplinler hayatta kalmak için elzemdi ve Moğol askeri gücünün omurgasını oluşturuyordu.'
        },
        naadam: {
          label: 'Naadam Festivali',
          title: 'Naadam Festivali',
          content: 'Moğol bozkırlarının enerjik yaz festivaline adım atın. Kartal dansı yapan güreşçilere, hızlı at yarışlarına, yetenekli okçulara ve renkli kültürel kutlamalara tanıklık edin!'
        },
        imperial: {
          label: 'İmparatorluk Sarayı',
          title: 'İmparatorluk Sarayı',
          content: 'Makro düzeyde entegrasyon ve uluslararası iş birliği için tarihi bir model olan Moğol İmparatorluğu\'nun egemen sarayına adım atın. Burada, Cengiz Han\'ın liderliği, farklı ulusların, kültürlerin ve ticaret ağlarının merkezi bir otorite altında güvenle kesişebileceği bir çerçeve oluşturmuştur.\n\nSon derece disiplinli imparatorluk muhafızları tarafından korunan ve barış dönemi istikrarının simgesi Dokuz Beyaz Tuğ tarafından denetlenen saray, üst düzey diplomasi için güvenli bir ortamı temsil eder.'
        },
        nomadic: {
          label: 'Göçebe Yaşamı',
          title: 'Göçebe Yaşamı',
          content: 'Geleneksel Moğol günlük yaşamının sıcak ve huzurlu ritmini deneyimleyin. Aileler yurt kamplarında kamp ateşlerinin etrafında toplanırken, çobanlar, oyun oynayan çocuklar ve çeşitli hayvanlar canlı bozkır köyüne hayat veriyor.'
        },
        unesco: {
          label: 'UNESCO Yaşayan Miras Anıtı',
          title: 'UNESCO Yaşayan Somut Olmayan Miras',
          content: 'UNESCO Yaşayan Miras Anıtı, Moğol göçebe geleneğinin koruduğu insanlığın başyapıtlarını kutlar: morin khuur kemanı, geleneksel deel kıyafeti, Naadam sporları ve geleneksel ger ustalığı.'
        },
        center: {
          label: 'Dokuz Beyaz Tuğ',
          description: 'Devletin Ruhu',
          title: 'Dokuz Beyaz Tuğ',
          content: 'Dokuz Beyaz Tuğ (Yisün Tsagaan Süld), Moğol devletinin ruhunu ve barış dönemini temsil eder. Beyaz atların kuyruk kıllarından yapılan bu semboller, Cengiz Han\'ın koruyucu dehasını ve ulusun kalıcı egemenliğini somutlaştırır.'
        },
        loading: 'Bozkır Yükleniyor...',
        instructions: 'Döndürmek için sürükleyin • Yakınlaştırmak için kaydırın'
      }
    }
  }
};

// Ensure 'mn' is the default for new visitors
if (typeof window !== 'undefined' && !localStorage.getItem('i18nextLng')) {
  localStorage.setItem('i18nextLng', 'mn');
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'mn',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    }
  });

// Page-level translation files are merged on top of the base resources above.
// Not listed here, on purpose: heritagePage + heritageShowcase (loaded with the Heritage page) and
// legalPages (loaded with the Privacy, Terms, Imprint and Governance pages). See locales/register.ts.
for (const bundle of [heritageGame, runnerGame, pagesMisc, partnersPage, siteUi]) {
  for (const lng of Object.keys(bundle) as Array<keyof typeof bundle>) {
    i18n.addResourceBundle(lng, 'translation', bundle[lng], true, true);
  }
}

export default i18n;
