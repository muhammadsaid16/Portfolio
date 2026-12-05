// certificates.ts — the credentials, transcribed from the documents themselves.
// Issuers, titles and dates come from each certificate; the verification links
// are the URLs printed on the certificate. Nothing here is inferred.

export interface Certificate {
  id: string;
  index: string;           // 01 – 08
  issuer: string;          // who issued it
  title: string;           // what it certifies
  detail: string;          // course part, credit, programme
  issuedOn: string;        // as printed on the document
  image: string;           // /certificates/*.webp
  imageAlt: string;        // full description for the reading view
  width: number;           // source dimensions, for the reading view
  height: number;
  verifyUrl?: string;      // issuer's own verification page
  verifyLabel?: string;
  fileUrl?: string;        // original document
  fileLabel?: string;
}

export const certificates: Certificate[] = [
  {
    id: "helsinki-full-stack-open",
    index: "01",
    issuer: "University of Helsinki",
    title: "Full Stack Open",
    detail: "Next.js · 1 ECTS",
    issuedOn: "27 Oct 2026",
    image: "/certificates/full-stack-open.webp",
    imageAlt:
      "Certificate of completion from the University of Helsinki for the Full Stack Open course, Next.js part, dated October 27, 2026.",
    width: 3508,
    height: 2480,
    verifyUrl:
      "https://courses.mooc.fi/certificates/validate/ivq3ux2sgamhxf8",
    verifyLabel: "Verify on MOOC.fi",
  },
  {
    id: "nasa-space-apps",
    index: "02",
    issuer: "NASA Space Apps Challenge",
    title: "Galactic Problem Solver",
    detail: "2026 Global Hackathon · Participation",
    issuedOn: "14–15 Nov 2026",
    image: "/certificates/nasa-space-apps.webp",
    imageAlt:
      "The 2026 NASA Space Apps Challenge Galactic Problem Solver certificate presented to Mohamed, dated November 14–15, 2026.",
    width: 1056,
    height: 816,
  },
  {
    id: "ibm-web-testing",
    index: "03",
    issuer: "IBM SkillsBuild",
    title: "Web Application Testing and Deployment",
    detail: "Professional excellence badge",
    issuedOn: "02 Dec 2026",
    image: "/certificates/ibm-web-testing.webp",
    imageAlt:
      "IBM SkillsBuild badge awarded for Web Application Testing and Deployment, issued December 2, 2026.",
    width: 3300,
    height: 2550,
    verifyUrl: "https://www.credly.com/go/Y9Cavh2Q",
    verifyLabel: "Verify on Credly",
  },
  {
    id: "ibm-responsive-web",
    index: "04",
    issuer: "IBM SkillsBuild",
    title: "Responsive Web Page Development",
    detail: "Professional excellence badge",
    issuedOn: "27 Nov 2026",
    image: "/certificates/ibm-responsive-web.webp",
    imageAlt:
      "IBM SkillsBuild badge awarded for Responsive Web Page Development, issued November 27, 2026.",
    width: 3301,
    height: 2550,
    verifyUrl:
      "https://www.credly.com/badges/3d75edfc-652e-407d-b730-a48982fcb1f7",
    verifyLabel: "Verify on Credly",
  },
  {
    id: "ibm-back-end",
    index: "05",
    issuer: "IBM SkillsBuild",
    title: "Back-End Development",
    detail: "Professional excellence badge",
    issuedOn: "25 Nov 2026",
    image: "/certificates/ibm-back-end.webp",
    imageAlt:
      "IBM SkillsBuild badge awarded for Back-End Development, issued November 25, 2026.",
    width: 2000,
    height: 1545,
    verifyUrl:
      "https://www.credly.com/badges/3441132f-bc87-4910-8211-c260d751f75e",
    verifyLabel: "Verify on Credly",
  },
  {
    id: "ibm-front-end",
    index: "06",
    issuer: "IBM SkillsBuild",
    title: "Front-End Web Development",
    detail: "Professional excellence badge",
    issuedOn: "24 Nov 2026",
    image: "/certificates/ibm-front-end.webp",
    imageAlt:
      "IBM SkillsBuild badge awarded for Front-End Web Development, issued November 24, 2026.",
    width: 2000,
    height: 1545,
    verifyUrl:
      "https://www.credly.com/badges/fba6f823-c3a3-416e-8454-61bfb205a701",
    verifyLabel: "Verify on Credly",
  },
  {
    id: "ibm-skillsbuild",
    index: "07",
    issuer: "IBM SkillsBuild",
    title: "Web Development Fundamentals",
    detail: "Professional excellence badge",
    issuedOn: "21 Oct 2026",
    image: "/certificates/ibm-skillsbuild.webp",
    imageAlt:
      "IBM SkillsBuild badge awarded for Web Development Fundamentals, issued October 21, 2026.",
    width: 2200,
    height: 1700,
    verifyUrl:
      "https://www.credly.com/badges/71531788-a32e-4078-94de-d2492ae09c44",
    verifyLabel: "Verify on Credly",
    fileUrl: "/certificates/ibm-skillsbuild.pdf",
    fileLabel: "Original PDF",
  },
  {
    id: "damanhour-python",
    index: "08",
    issuer: "Damanhour University",
    title: "Programming Fundamentals Using Python",
    detail: "Course certificate · Python",
    issuedOn: "August 2026",
    image: "/certificates/damanhour-python.webp",
    imageAlt:
      "Certificate from Damanhour University for the course Programming Fundamentals Using Python, dated August 2026.",
    width: 1700,
    height: 1139,
  },
];
