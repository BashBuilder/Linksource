/**
 * Authoritative verbatim content store for LinkSource Consultants LLC (LSC).
 * Source: https://www.linkconsult.biz/ (audited 2026-12-20; see CONTENT_INVENTORY.md).
 *
 * NON-NEGOTIABLE CONTENT PRESERVATION RULE:
 * Every heading, paragraph, biography, service description, project record,
 * address, phone number, and email below is preserved verbatim from the live site.
 * Invisible UTF-8 BOMs (\ufeff) and layout-only &nbsp; indentation have been stripped.
 */

export const SITE_INFO = {
  organizationName: "LinkSource Consultants",
  legalName: "LinkSource Consultants LLC (LSC)",
  brandTagline: "Convenience. Trust. Security",
  heroTagline: "We Link Businesses & People With Opportunities",
  address: {
    street: "420 E. 25th STREET, SUITE 2C",
    city: "Baltimore",
    state: "MD",
    postalCode: "21218",
    country: "United States",
    vCardLine2: "Baltimore 21218",
    fullMapAddress: "420 E. 25th STREET, SUITE 2C, Baltimore, MD 21218",
  },
  phone: {
    raw: "4434738288",
    label: "ph: 4434738288",
    href: "tel:+14434738288",
  },
  email: {
    address: "admin@linkconsult.biz",
    href: "mailto:admin@linkconsult.biz",
  },
  copyright: "Copyright 2015 LinkSource Consultants. All rights reserved.",
  siteUrl: "https://www.linkconsult.biz",
} as const;

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Products & Services",
    href: "/services",
    children: [
      {
        label: "Products & Services",
        href: "/services",
        description: "Complete portfolio of eleven consulting, procurement, real estate, and advisory services.",
      },
      {
        label: "LinkSource Energy Efficiency Projects",
        href: "/services/energy-efficiency-projects",
        description: "BGE Service Provider & Georgia Power Trade Ally lighting retrofit portfolio.",
      },
    ],
  },
  { label: "Contact Us", href: "/contact" },
];

export const HOME_CONTENT = {
  pageHeading: "Home",
  companyHeading: "LinkSource Consultants LLC (LSC)",
  tagline: "We Link Businesses & People With Opportunities",
  introParagraph:
    "LSC is a business, real estate, and full energy services consulting firm based in Baltimore Maryland. LinkSource has an excellent management team of Nigeria and US based professionals with direct and relevant experiences in all these related industries.",
  briefHeading: "Brief Of What We Do",
  briefParagraph:
    "We research, analyze, interpret, and provide our clients with social, political, business, procedural, economic, and technical information relevant to their investment plans and energy (commercial & residential) needs. Moreover, if requested, and upon specific commission, we further assist with their company registration, licensing, personnel, transportation, and housing drives.",
  divisions: [
    {
      id: "hr-recruitment",
      title: "LinkSource Human Resources & Recruitment Solutions",
      rawPrefix: "LinkSource Human Resources & Recruitment Solutions -",
      description:
        "provides both executive search services focusing on temporary and contract staffing and career placement to small businesses, profit and not-for profit associations and corporations.",
    },
    {
      id: "business-real-estate-energy",
      title: "LinkSource Consultants (Business, Real Estate, & Full Energy Services",
      rawPrefix: "LinkSource Consultants (Business, Real Estate, & Full Energy Services -",
      description:
        "provides investment, business, real estate, and energy efficiency/conservation consulting services to private individuals and investors, national and/or multi-national corporations.",
    },
  ],
  cta: {
    heading: "Call Us Today!",
    beforeLink: "Please feel free to ",
    linkText: "contact",
    afterLink:
      " our team of highly trained professionals ready to assist you meet your investment, business,real estate, and energy conservation needs.",
  },
} as const;

export interface LeaderProfile {
  id: string;
  board: "The Management Board" | "The Advisory Board";
  rosterName: string;
  initials: string;
  fullHeading: string;
  roleSummary: string;
  biography: string;
}

export const ABOUT_CONTENT = {
  pageHeading: "About Us",
  vision: {
    heading: "OUR VISION",
    body: "To provide excellent and indispensable investment, business, real estate, and energy management (efficiency and conservation) consulting services to private individuals, national or multi-national corporations and investors doing business in the African or the American markets.",
  },
  mission: {
    heading: "OUR MISSION",
    body: "Our Mission is to provide clients a complete range of services and solutions and to act as a one-stop center for current and future investment and business plans in Africa and the United States of America. We research, analyze, interpret, and provide our clients with social, political, business, procedural, economic, and technical information relevant to their investment plans. And upon specific commission, we will further assist their registration, licensing, personnel, transportation, and housing drives, if requested.",
  },
  goal: {
    heading: "OUR GOAL",
    body: "Our professional goal is to make available and use the knowledge, experience, expertise, and resources of our principal officers, staff, and advisors to assist willing investors to effectively pursue and realize their investment opportunities and dreams in any part of Africa and the United States. Our business goal is to provide effective service throughout the United States and Africa.",
  },
  whoWeAreHeading: "Who We Are",
  managementBoardHeading: "The Management Board",
  advisoryBoardHeading: "The Advisory Board",
  profiles: [
    {
      id: "babajide-john-fadeyi",
      board: "The Management Board",
      rosterName: "Babajide John Fadeyi",
      initials: "BF",
      fullHeading: "Babajide John Fadeyi Ph.D. Founding Partner - Administration.",
      roleSummary: "Founding Partner — Administration",
      biography:
        "Babajide John Fadeyi formerly the Vice President Operations at Bemo Solutions a full energy services company in Baltimore Maryland is the Managing Partner a LinkSource Consultants. Dr. Fadeyi practiced law in Lagos and Ibadan in Nigeria from 1993-2003 where his areas of concentrations were commercial law, arbitration, and personal property law. In 2004, Dr. Fadeyi as a graduate law (LL.M) student of Laws of the United States (LOTUS) at the University Baltimore School of Law contributed to the publication “DeWitty on Dietary Supplement Law” - Manual of Dietary Supplement, Herbal Remedy, and Traditional Medicine Regulation. The manual reviewed dietary supplement changing laws and regulations in United States and select international jurisdictions. Dr. Fadeyi at different times was Associate member, The Chartered Institute of Arbitrators, England, and a Certified Residential Program Administrator, and a Licensed Realtor in the State of Maryland USA. Dr. Fadeyi in September 2014 graduated with a Ph.D., in Industrial and Organizational Psychology from Capella University, Minneapolis, Minnesota USA.",
    },
    {
      id: "oyeyemi-omotoso",
      board: "The Management Board",
      rosterName: "Oyeyemi Omotoso",
      initials: "OO",
      fullHeading: "Oyeyemi Omotoso. Founding Partner - Operations",
      roleSummary: "Founding Partner — Operations",
      biography:
        "Oyeyemi Omotoso spent many years in Educational Administration and Planning. He is a writer, author, and poet. He is presently engaged and has experience in the finance sector of the United States market economy. His area of concentration is residential and commercial mortgage brokerage. He operates in Texas. Mr. Omotoso has earned a B.A. [Ed.] degree in History from Obafemi Awolowo University, Ile Ife and M.A. in Communications; Language Arts from the University of Ibadan",
    },
    {
      id: "morad-eghbal",
      board: "The Advisory Board",
      rosterName: "Morad Eghbal",
      initials: "ME",
      fullHeading: "Morad Eghbal PhD. General Advisory (International Business)",
      roleSummary: "General Advisory — International Business",
      biography:
        "Morad Eghbal has served as the Director of the LL.M., degree program and the Deputy Director of The center for International Law at the University Of Baltimore School Of Law. His area of expertise includes foreign entity rules and practices in the context of domestic and international inter- firm agreements, and customs and tariffs and their impact on international and regional agreements. Previously, he was an associate at the law offices of former state senator, Omer L. Rains, in Sacramento, California, where his assignments involved international banking and finance, U.S.-China trade relations, and European Community law. Professor Eghbal has earned an LL.M., in Transnational Business Practice from the University of the Pacific, McGeorge School of Law, and advanced certificates in International legal Studies from Inns of Court of Law in London, the University of Salzburg in Austria and Eotvos-Lorand University in Hamburg.",
    },
  ] as LeaderProfile[],
};

export interface ServiceItem {
  id: string;
  category: string;
  heading: string;
  description: string;
  relatedHref?: string;
  relatedLabel?: string;
}

export const SERVICE_CATEGORIES = [
  {
    id: "advisory-intelligence",
    label: "Business Intelligence & Investment Advisory",
  },
  {
    id: "trade-procurement",
    label: "Procurement, Markets & Sales",
  },
  {
    id: "energy-real-estate",
    label: "Energy Management & Real Estate",
  },
  {
    id: "protection-support",
    label: "Asset Protection, Debt & Language Support",
  },
] as const;

export const SERVICES_CONTENT = {
  pageHeading: "Products & Services",
  originalHeading: "Products/Services",
  services: [
    {
      id: "commercial-credit-status-investigation",
      category: "advisory-intelligence",
      heading: "Commercial Credit and Status Investigation:",
      description:
        "LinkSource Consultants LLC help verify the authenticity and status of any local intended corporate partner. Such investigation may include, if available the intended partner's company registration status, corporate history, structure, company background, key personnel information, financial profiles, banking and banking relationships, auditing advisor and controls, operating situation, staff size range of products, facilities, profiles of subsidiaries and affiliates, current challenges, market capabilities, etc.",
    },
    {
      id: "investment-services",
      category: "advisory-intelligence",
      heading: "Investment Services:",
      description:
        "LinkSource Consultants LLC help conduct credit/status reports of intended local partners, or locate/recommend agents and joint venture partners.",
    },
    {
      id: "business-information-collection",
      category: "advisory-intelligence",
      heading: "Business Information Collection:",
      description:
        "LinkSource provide clients with information on government and municipal policies, current and archival business trends and information about various enterprises throughout Africa and America. Information includes profiles of individuals, and key decision makers who may exert considerable influence on proposed projects.",
    },
    {
      id: "procurement",
      category: "trade-procurement",
      heading: "Procurement:",
      description:
        "LinkSource Consultants LLC assists its clients, corporate and individuals to procure in any continent particularly Europe and continental USA goods and other products including, heavy equipment, machineries and motor vehicles of all types. LinkSource Consultants LLC also assists clients, through affiliate companies to ship, provide customs clearing services, and warehouse such goods in the country of destination, particularly in Nigeria & Ghana.",
    },
    {
      id: "product-information",
      category: "trade-procurement",
      heading: "Product Information:",
      description:
        "This includes research on advertising effectiveness, new product market research, competitive marketing, and market saturation",
    },
    {
      id: "sales",
      category: "trade-procurement",
      heading: "Sales:",
      description:
        "LinkSource recommend options for sales and marketing in target markets.",
    },
    {
      id: "energy-management",
      category: "energy-real-estate",
      heading: "Energy Management (Efficiency/Conservation) Services:",
      description:
        "LinkSource assists its clients including residential and commercial utility ratepayers in different states in United States meet their energy reduction needs.",
      relatedHref: "/services/energy-efficiency-projects",
      relatedLabel: "View LinkSource Energy Efficiency Projects",
    },
    {
      id: "real-estate",
      category: "energy-real-estate",
      heading: "Real Estate:",
      description:
        "Our Principla Partner, Mr. Babajide John Fadeyi is a State of Maryland Certified Real Estate Sales Person and an Independent Contractor/Realtor with Execuhome Realty. Mr. Fadeyi help provide real estate services (Buying & Selling) to both corporate and indvidual real estate buyer/s and seller/s.",
    },
    {
      id: "information-asset-protection",
      category: "protection-support",
      heading: "Information and Asset Protection:",
      description:
        "LinkSource Consultants LLC assists clients, through affiliate associates, in making inquiries on trademark and patent registration, intellectual property protection, trademark and copyright investigation in cases of infringement and trademark imitation.",
    },
    {
      id: "debt-investigation-negotiation",
      category: "protection-support",
      heading: "Debt Investigation and Negotiation:",
      description:
        "LinkSource Consultants LLC assists its clients to locate corporate debtors and set-up the initial negotiations of repayment of corporate debt.",
    },
    {
      id: "interpreters",
      category: "protection-support",
      heading: "Interpreters:",
      description:
        "LinkSource Consultants LLC help clients break language barriers by providing through affiliate associates interpreters in a variety of African & Asian languages including French and Portuguese",
    },
  ] as ServiceItem[],
};

export interface EnergyProject {
  id: string;
  index: number;
  state: "Maryland" | "Georgia";
  clientName: string;
  contactPerson?: string;
  address: string;
  phoneDisplay: string;
  telHref: string;
  verbatimEntry: string;
}

export const ENERGY_PROJECTS_CONTENT = {
  pageHeading: "LinkSource Energy Efficiency Projects",
  subHeading: "Energy Conservation / Lighting Retrofit / Replacement Projects",
  overviewParagraph:
    "In May 2015 LinkSource became a State of Maryland Baltimore Gas Electric (BGE) Service Provider and a Trade Ally to the State of Georgia, Georgia Power. LinkSource since patering with these two utilitiy companies has successfully retrofitted and or replaced high energy consuming fixtures like metal halides, T12s and T8s Flourescent Troffers and Strips, High Pressure Sodium for over one hundred and nine (101) clients and received over $315,000.00 in lighting retrofits or replacements rebates.",
  completedHeading: "Completed Lighting Retrofit/Replacement Projects",
  marylandHeading: "Some Major Completed Projects in Maryland",
  georgiaHeading: "Some Major Completed Projects in Georgia",
  projects: [
    // Maryland (15)
    {
      id: "md-1",
      index: 1,
      state: "Maryland",
      clientName: "REHOBOTH INTERNATIONAL COVENANT CHURCH MAIN SANCTUARY",
      contactPerson: "c/o APOSTLE CHRIS WILLIAMS",
      address: "9002 LIBERTY ROAD, RANDALLSTOWN, MD 21133",
      phoneDisplay: "Contact Phone: (410) 949-7999",
      telHref: "tel:+14109497999",
      verbatimEntry:
        "REHOBOTH INTERNATIONAL COVENANT CHURCH MAIN SANCTUARY c/o APOSTLE CHRIS WILLIAMS, 9002 LIBERTY ROAD, RANDALLSTOWN, MD 21133 Contact Phone: (410) 949-7999",
    },
    {
      id: "md-2",
      index: 2,
      state: "Maryland",
      clientName: "DOCTORS OFFICES",
      contactPerson: "C/o NICK HAPSIS / TRENT THOMAS",
      address: "1113 BEARDS-HILL ROAD, ABERDEEN, MD 21001",
      phoneDisplay: "Contact Phone: (410) 877-5023",
      telHref: "tel:+14108775023",
      verbatimEntry:
        "DOCTORS OFFICES, C/o NICK HAPSIS / TRENT THOMAS, 1113 BEARDS-HILL ROAD, ABERDEEN, MD 21001 Contact Phone: (410) 877-5023",
    },
    {
      id: "md-3",
      index: 3,
      state: "Maryland",
      clientName: "TRISTOMO PROPS LLC",
      address: "1111 BEARDS-HILL RD PS*, ABERDEEN, MD 21001",
      phoneDisplay: "Contact Phone: (410) 877-5023",
      telHref: "tel:+14108775023",
      verbatimEntry:
        "TRISTOMO PROPS LLC, 1111 BEARDS-HILL RD PS*, ABERDEEN, MD 21001 Contact Phone: (410) 877-5023",
    },
    {
      id: "md-4",
      index: 4,
      state: "Maryland",
      clientName: "ABDULLAI AUTO REPAIR SERVICES",
      contactPerson: "C/o MONRAIMON ABDULLAI",
      address: "R2215 N MONROE STREET, BALTIMORE, MD 21217",
      phoneDisplay: "Contact Phone: (301) 256-5250",
      telHref: "tel:+13012565250",
      verbatimEntry:
        "ABDULLAI AUTO REPAIR SERVICES C/o MONRAIMON ABDULLAI, R2215 N MONROE STREET, BALTIMORE, MD 21217 Contact Phone: (301) 256-5250",
    },
    {
      id: "md-5",
      index: 5,
      state: "Maryland",
      clientName: "REISTERSTOWN SEVENTH-DAY ADVENTIST CHRUCH",
      contactPerson: "c/o PASTOR ANDRE HASTICK",
      address: "7 BERRYMANS LANE, REISTERSTOWN, MD 21136",
      phoneDisplay: "Contact Phone: (410) 833-4634",
      telHref: "tel:+14108334634",
      verbatimEntry:
        "REISTERSTOWN SEVENTH-DAY ADVENTIST CHRUCH, c/o PASTOR ANDRE HASTICK, 7 BERRYMANS LANE, REISTERSTOWN, MD 21136 Contact Phone: (410) 833-4634",
    },
    {
      id: "md-6",
      index: 6,
      state: "Maryland",
      clientName: "CHRIST THE TRUTH MINISTRIES INC",
      contactPerson: "c/o ADENIKE ADEJUMO-BANKOLE",
      address: "5506 CHURCH ROAD, MITCHELLVILLE, MD 20716",
      phoneDisplay: "Contact Phone: (301) 262-2120",
      telHref: "tel:+13012622120",
      verbatimEntry:
        "CHRIST THE TRUTH MINISTRIES INC, c/o ADENIKE ADEJUMO-BANKOLE, 5506 CHURCH ROAD, MITCHELLVILLE, MD 20716 Contact Phone: (301) 262-2120",
    },
    {
      id: "md-7",
      index: 7,
      state: "Maryland",
      clientName: "REDEEMED CHRISTIAN CHURCH OF GOD aka CHRIST VILLA",
      contactPerson: "c/o PASTOR SESAN KUFORIJI",
      address: "2301 PUTTY HILL AVENUE, PARKVILLE, MD 21234",
      phoneDisplay: "Contact Phone: (410) 493-2975",
      telHref: "tel:+14104932975",
      verbatimEntry:
        "REDEEMED CHRISTIAN CHURCH OF GOD aka CHRIST VILLA, c/o PASTOR SESAN KUFORIJI 2301 PUTTY HILL AVENUE, PARKVILLE, MD 21234 Contact Phone: (410) 493-2975",
    },
    {
      id: "md-8",
      index: 8,
      state: "Maryland",
      clientName: "PANTRY 1",
      contactPerson: "c/o DIPAK DESAI",
      address: "5100 OLD COURT, RANDALLSTOWN, MD 21133",
      phoneDisplay: "Contact Phone: (410) 655-0718",
      telHref: "tel:+14106550718",
      verbatimEntry:
        "PANTRY 1 c/o DIPAK DESAI, 5100 OLD COURT, RANDALLSTOWN, MD 21133 Contact Phone: (410) 655-0718",
    },
    {
      id: "md-9",
      index: 9,
      state: "Maryland",
      clientName: "OLIVE TREE RESTAURANT & BAR (Glen Burnie & Aberdeen)",
      contactPerson: "c/o TAMMY LOWRY-GAULT",
      address:
        "7005 RITCHIE HWY, GLEN BURNIE, MD 21056, and OLIVE TREE RESTAURANT & BAR, 1005 BEARDS-HILL ROAD, ABERDEEN, MD 21001",
      phoneDisplay: "Contact Phone: (410) 600-2200",
      telHref: "tel:+14106002200",
      verbatimEntry:
        "OLIVE TREE RESTAURANT & BAR, 7005 RITCHIE HWY, GLEN BURNIE, MD 21056, and OLIVE TREE RESTAURANT & BAR, 1005 BEARDS-HILL ROAD, ABERDEEN, MD 21001, c/o TAMMY LOWRY-GAULT Contact Phone: (410) 600-2200",
    },
    {
      id: "md-10",
      index: 10,
      state: "Maryland",
      clientName: "WINDSOR INN aka RV ASSOCS LTD",
      contactPerson: "c/o TAMMY LOWRY-GAULT",
      address: "7207 WINDSOR MILL RD, WINDSOR MILL, MD 21244",
      phoneDisplay: "Contact Phone: (410) 600-2200",
      telHref: "tel:+14106002200",
      verbatimEntry:
        "WINDSOR INN aka RV ASSOCS LTD, 7207 WINDSOR MILL RD, WINDSOR MILL, MD 21244 c/o TAMMY LOWRY-GAULT Contact Phone: (410) 600-2200",
    },
    {
      id: "md-11",
      index: 11,
      state: "Maryland",
      clientName: "WINDSOR CHRISTIAN ACADEMY",
      contactPerson: "c/o CHARLES ENIANG",
      address: "7704 WINDSOR MILL ROAD, WINDSOR MILL, MD 21244",
      phoneDisplay: "Contact Phone: (443) 760-6086",
      telHref: "tel:+14437606086",
      verbatimEntry:
        "WINDSOR CHRISTIAN ACADEMY, c/o CHARLES ENIANG 7704 WINDSOR MILL ROAD, WINDSOR MILL, MD 21244 Contact Phone: (443) 760-6086",
    },
    {
      id: "md-12",
      index: 12,
      state: "Maryland",
      clientName: "CHESAPEAKE HOTEL CORP – HOLIDAY INN",
      contactPerson: "c/o TAMMY LOWRY GAULT",
      address: "1007 BEARDS HILL ROAD, ABERDEEN, MD 21001",
      phoneDisplay: "Contact Phone: (410) 600-2200",
      telHref: "tel:+14106002200",
      verbatimEntry:
        "CHESAPEAKE HOTEL CORP – HOLIDAY INN, c/o TAMMY LOWRY GAULT, 1007 BEARDS HILL ROAD, ABERDEEN, MD 21001 Contact Phone: (410) 600-2200",
    },
    {
      id: "md-13",
      index: 13,
      state: "Maryland",
      clientName: "STERLING AUTOMOTIVE",
      contactPerson: "c/o AINSWORTH, MIKE",
      address: "1325 S PHILADELPHIA BLVD, EDGEWOOD, MD 21040",
      phoneDisplay: "Contact Phone: (410) 273-8989",
      telHref: "tel:+14102738989",
      verbatimEntry:
        "STERLING AUTOMOTIVE, c/o AINSWORTH, MIKE, 1325 S PHILADELPHIA BLVD, EDGEWOOD, MD 21040 Contact Phone: (410) 273-8989",
    },
    {
      id: "md-14",
      index: 14,
      state: "Maryland",
      clientName: "LIQUOR PUMP",
      contactPerson: "c/o HARRY METHA",
      address: "8535 OLD HARFORD ROAD, PARKVILLE MD 21234",
      phoneDisplay: "Contact Phone: (410) 668-1820",
      telHref: "tel:+14106681820",
      verbatimEntry:
        "LIQUOR PUMP, c/o HARRY METHA, 8535 OLD HARFORD ROAD, PARKVILLE MD 21234 Contact Phone: Contact Phone: (410) 668-1820",
    },
    {
      id: "md-15",
      index: 15,
      state: "Maryland",
      clientName: "REDEEMED CHRISTIAN CHURCH OF GOD aka JESUS TABERNACLE",
      contactPerson: "c/o DAPO ADEWOLE",
      address: "10176 BALTIMORE NATL. PIKE, #117, ELLICOTT CITY, MD21042",
      phoneDisplay: "Contact Phone: (301) 440-6193",
      telHref: "tel:+13014406193",
      verbatimEntry:
        "REDEEMED CHRISTIAN CHURCH OF GOD aka JESUS TABERNACLE c/o DAPO ADEWOLE, 10176 BALTIMORE NATL. PIKE, #117, ELLICOTT CITY, MD21042 Contact Phone: (301) 440-6193",
    },
    // Georgia (4)
    {
      id: "ga-1",
      index: 1,
      state: "Georgia",
      clientName: "TRANS ATLANTIC ARCADE",
      contactPerson: "c/o JOY IYABODE AWOYEMI",
      address: "4462 JONESBORO ROAD, FOREST PARK, GA 30297",
      phoneDisplay: "Contact Phone: (404) 519-0190 -2",
      telHref: "tel:+14045190190",
      verbatimEntry:
        "TRANS ATLANTIC ARCADE c/o JOY IYABODE AWOYEMI, 4462 JONESBORO ROAD, FOREST PARK, GA 30297 Contact Phone: (404) 519-0190 -2",
    },
    {
      id: "ga-2",
      index: 2,
      state: "Georgia",
      clientName: "GLOBAL VISION",
      contactPerson: "c/o APOSTLE TIM ATUNNISE",
      address: "1078 CITIZENS PKWY, MORROW, G 30274",
      phoneDisplay: "Contact Phone: (770) 374-748",
      telHref: "tel:770374748",
      verbatimEntry:
        "GLOBAL VISION c/o APOSTLE TIM ATUNNISE, 1078 CITIZENS PKWY, MORROW, G 30274, Contact Phone: (770) 374-748",
    },
    {
      id: "ga-3",
      index: 3,
      state: "Georgia",
      clientName: "DIVINE VISITATION INTERNATIONAL MINISTRIES",
      contactPerson: "c/o PASTOR NOBLE IBE",
      address: "875 SCENIC HWY, LAWRENCEVILLE, GA 30045",
      phoneDisplay: "Contact Phone: (678) 837-8783",
      telHref: "tel:+16788378783",
      verbatimEntry:
        "DIVINE VISITATION INTERNATIONAL MINISTRIES c/o PASTOR NOBLE IBE, 875 SCENIC HWY, LAWRENCEVILLE, GA 30045 Contact Phone: (678) 837-8783",
    },
    {
      id: "ga-4",
      index: 4,
      state: "Georgia",
      clientName: "REDEEMED CHRISTIAN CHURCH OF GOD",
      contactPerson: "c/o PASTOR ADEFILA",
      address: "3810 WALDROP RD, DECATUR, GA 30034",
      phoneDisplay: "Contact Phone: Tel: (678) 687-5460",
      telHref: "tel:+16786875460",
      verbatimEntry:
        "REDEEMED CHRISTIAN CHURCH OF GOD, c/o PASTOR ADEFILA, 3810 WALDROP RD, DECATUR, GA 30034 Contact Phone: Tel: (678) 687-5460",
    },
  ] as EnergyProject[],
};

export const CONTACT_CONTENT = {
  pageHeading: "Contact Us",
  formTitle: "Customer Request Form",
  introParagraph:
    "Use this form to contact us to get more information about our company services. Please be sure to enter as much information as you can to enable us have an idea of how to proceed to assist you and one of our management staff will contact you within 24hours.",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=420+E.+25th+STREET+SUITE+2C+Baltimore+MD+21218",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=420+E.+25th+STREET,+SUITE+2C,+Baltimore,+MD+21218&t=&z=15&ie=UTF8&iwloc=&output=embed",
} as const;
