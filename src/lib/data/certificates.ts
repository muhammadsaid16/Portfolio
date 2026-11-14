// certificates.ts — the credentials, transcribed from the documents themselves.
// Issuers, titles and dates come from each certificate; the verification links
// are the URLs printed on the certificate. Nothing here is inferred.

export interface Certificate {
  id: string;
  index: string;           // 01 / 02 / 03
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
    id: "ibm-skillsbuild",
    index: "02",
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
    index: "03",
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
