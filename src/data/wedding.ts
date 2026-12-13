export interface WeddingEvent {
  id: string;
  name: string;
  subTitle: string;
  date: string;
  dateISO: string;
  islamicDate: string;
  time: string;
  lunchDetail?: string;
  venue: string;
  address: string;
  city: string;
  state: string;
  country: string;
  mapsSearchUrl: string;
  badge: string;
}

export interface FamilySide {
  side: "bride" | "groom";
  title: string;
  candidateName: string;
  qualifications: string; // leave empty to hide
  relationshipTitle: string; // leave empty to hide
  fatherInfo: string; // leave empty to hide
  additionalInfo: string;
  city?: string;
  issuedBy?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
  tag: string;
}

export interface WeddingData {
  bismillahArabic: string;
  bismillahEnglish: string;
  bride: {
    fullName: string;
    qualifications: string; // leave empty to hide
    shortName: string;
  };
  groom: {
    fullName: string;
    qualifications: string; // leave empty to hide
    shortName: string;
  };
  monogram: string;
  dateSummary: string;
  islamicDateSummary: string;
  locationSummary: string;
  targetDateTimeISO: string; // Walima target in IST: 2027-01-15T20:00:00+05:30
  mainInvitationMessage: {
    heading: string;
    invitationBy: string;
    body: string;
    eventInvite: string;
  };
  events: WeddingEvent[];
  families: {
    bride: FamilySide;
    groom: FamilySide;
  };
  closing: {
    title: string;
    duaArabic: string;
    duaTranslation: string;
    message: string;
    compliments: string;
    familyCompliments: string;
  };
  shareDetails: {
    title: string;
    messageText: string;
  };
  qrCode: {
    imageSrc: string;
    title: string;
    caption: string;
  };
}

export const weddingData: WeddingData = {
  bismillahArabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
  bismillahEnglish: "In the name of Allah, the Most Beneficent, the Most Merciful",
  bride: {
    fullName: "Insiya Zehra",
    qualifications: "",
    shortName: "Insiya",
  },
  groom: {
    fullName: "Sayyed Hasan Raza",
    qualifications: "",
    shortName: "Hasan",
  },
  monogram: "H&I",
  dateSummary: "15 January 2027",
  islamicDateSummary: "7th Sha'ban 1448 Hijri",
  locationSummary: "Malwani, Malad West, Mumbai",
  targetDateTimeISO: "2027-01-15T20:00:00+05:30",
  mainInvitationMessage: {
    heading: "InshaAllah Walima",
    invitationBy: "Mr. & Mrs. Sayyed Alam Raza",
    body: "cordially anticipate the honour of your prayerful presence to grace the auspicious occasion of the Walima ceremony of their beloved son, Sayyed Hasan Raza, with Insiya Zehra.",
    eventInvite: "With the blessings of Allah and our families, we invite you to join us for the Walima.",
  },
  events: [
    {
      id: "walima",
      name: "Walima",
      subTitle: "The Joyful Reception",
      date: "Friday, 15 January 2027",
      dateISO: "2027-01-15",
      islamicDate: "7th Sha'ban 1448 Hijri",
      time: "8:00 PM to 12:00 AM",
      venue: "Nadir Mandap Decorator",
      address:
        "Hall No 1, Opp. Best Quarter, Behind Samna Nagar, Near Bus Depot Gate No 8, Malwani, Malad West",
      city: "Mumbai",
      state: "Maharashtra",
      country: "India",
      mapsSearchUrl:
        "https://www.google.com/maps/search/?api=1&query=Nadir+Mandap+Decorator+Gate+No+8+Malwani+Malad+West+Mumbai",
      badge: "Walima Ceremony",
    },
  ],
  families: {
    bride: {
      side: "bride",
      title: "Bride's Family",
      candidateName: "Insiya Zehra",
      qualifications: "",
      relationshipTitle: "",
      fatherInfo: "Daughter of Mr. Kamal Hasan Khan",
      additionalInfo: "",
    },
    groom: {
      side: "groom",
      title: "Groom's Family",
      candidateName: "Sayyed Hasan Raza",
      qualifications: "",
      relationshipTitle: "Son of Mr. Alam Raza Sayyed",
      fatherInfo: "",
      additionalInfo: "",
    },
  },
  closing: {
    title: "With Heartfelt Gratitude & Duas",
    duaArabic: "بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
    duaTranslation:
      "“May Allah bless you, shower His blessings upon you, and unite you both in goodness.”",
    message:
      "Thank you for being part of our celebration. Your presence and duas mean so much to our families. Oh Allah, guide this marriage to the best of understanding, happiness, prosperity and success. Aameen.",
    compliments: "With best compliments from All Relatives & Friends",
    familyCompliments:
      "With Best Compliments: Sayyed Mehndi Raza, Wasi Raza & Mohammed Raza",
  },
  shareDetails: {
    title: "Walima Invitation — Sayyed Hasan Raza & Insiya Zehra",
    messageText:
      "Walima Invitation — Sayyed Hasan Raza & Insiya Zehra\n\nWalima: Friday, 15 January 2027, 8:00 PM to 12:00 AM, Nadir Mandap Decorator, Hall No 1, Opp. Best Quarter, Behind Samna Nagar, Near Bus Depot Gate No 8, Malwani, Malad West, Mumbai.\n\nWe warmly invite you to join us and bless the couple.",
  },
  qrCode: {
    imageSrc: "/images/invitation-qr.png",
    title: "Venue Location QR Code",
    caption: "Scan with your camera or QR reader to open the venue in Google Maps.",
  },
};

export const galleryItems: GalleryItem[] = [
  {
    id: "wedding-artwork",
    title: "Walima Invitation Artwork",
    caption:
      "Walima invitation artwork of Hasan & Insiya in emerald green and antique gold.",
    src: "/images/wedding-artwork.png",
    alt: "Hasan weds Insiya Walima invitation artwork",
    tag: "Artwork",
  },
];
