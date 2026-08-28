'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';

// ─── Types ────────────────────────────────────────────────────────────────────
type Language = 'en' | 'sw';

interface NavItem {label: string;href: string;}
interface AcademicProgram {
  id: string;badge: string;title: string;ageRange: string;
  description: string;subjects: string[];image: string;alt: string;
  badgeColor: string;comingSoon?: boolean;
}
interface Activity {icon: React.ReactNode;title: string;description: string;image: string;alt: string;}
interface Facility {title: string;description: string;image: string;alt: string;badge: string;}
interface Testimonial {quote: string;name: string;role: string;initials: string;color: string;}
interface StatItem {value: string;label: string;icon: React.ReactNode;}

// ─── Split Text Component ─────────────────────────────────────────────────────
function SplitText({ text, className, delay = 0 }: {text: string;className?: string;delay?: number;}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = text.split(' ');
    const fallbackMs = delay + words.length * 60 + 800;
    const fallback = setTimeout(() => setVisible(true), fallbackMs);
    const obs = new IntersectionObserver(
      ([entry]) => {if (entry.isIntersecting) {setVisible(true);clearTimeout(fallback);obs.disconnect();}},
      { threshold: 0, rootMargin: '0px' }
    );
    obs.observe(el);
    return () => {obs.disconnect();clearTimeout(fallback);};
  }, [delay, text]);

  const words = text.split(' ');
  return (
    <span ref={ref} className={className} aria-label={text}>
      {words.map((word, i) =>
      <span key={i} className="split-word" style={{ marginRight: '0.25em' }}>
          <span
          className="split-word-inner"
          style={{
            transitionDelay: visible ? `${delay + i * 60}ms` : '0ms',
            transform: visible ? 'translateY(0)' : 'translateY(110%)',
            opacity: visible ? 1 : 0
          }}>
            {word}
          </span>
        </span>
      )}
    </span>);
}

// ─── Translations ─────────────────────────────────────────────────────────────
const T = {
  en: {
    langToggle: 'SW', langLabel: 'Kiswahili',
    admissionsOpen: 'Admissions Open — 2025/2026 Academic Year',
    heroTitle1: 'Where Every', heroTitle2: 'Child Finds', heroTitle3: 'Their Way',
    heroSub: 'Frozen Mountain Nursery, Primary & Secondary School — nurturing curious minds, building strong character, and inspiring a lifelong love of learning.',
    dayBoarding: 'Day & Boarding School', applyBtn: 'Apply for Admission', discoverBtn: 'Discover Our School',
    aboutLabel: 'Our Story', aboutHeading: 'A Growing School with a Vision for Excellence',
    aboutP1: 'Frozen Mountain Nursery and Primary School is a growing educational institution located in King\'anzi A, Kwembe Ward, Ubungo District, Dar es Salaam. The school is expanding its educational services to include Ordinary Level Secondary Education from Form I to Form IV, creating a continuous learning journey for students.',
    aboutP2: 'The school is conveniently accessible from Ilala through Kinyerezi, and from Ubungo through Mbezi Mwisho. Situated away from the noise and congestion of busy commercial areas, the location provides a peaceful and welcoming environment where students can concentrate on their studies.',
    visionLabel: 'Vision', visionText: 'To be a centre of excellence in promoting quality education that is competitive both locally and internationally.',
    missionLabel: 'Mission', missionText: 'To develop well-rounded, confident, and responsible individuals who aspire to achieve their full potential, by providing a welcoming, happy, and supportive learning environment in which everyone is equal and all achievements are celebrated.',
    exploreBtn: 'Explore Our Programmes',
    rulesLabel: 'School Rules & Regulations', rulesHeading: 'Rules & Regulations',
    rulesSub: 'All students are expected to uphold these rules to ensure a safe, respectful, and productive learning environment.',
    rules: [
    'All students must attend school regularly.',
    'Students are required to always be punctual.',
    'School starts at 7:30 am.',
    'The school gate will be closed at 9:00 am; pupils who arrive after this time will not be allowed to enter.',
    'Students must remain quiet, attentive, and well-behaved during lessons.',
    'Students must wear a neat school uniform and maintain high standards of personal hygiene.',
    'Hair plaiting is permitted for girls; boys must keep their hair short and tidy.',
    'Students are not allowed to bring valuables or large sums of money to school.',
    'The use of vulgar or abusive language is strictly prohibited. Any student who steals or engages in fighting that causes serious injury to others may be dismissed from school.',
    'Students must show respect to teachers, elders, and national as well as school symbols.',
    'Students must keep the school campus clean and must not damage any school property.',
    'Students are responsible for taking care of their personal belongings.',
    'Students are not allowed to leave the school campus during learning hours without permission.',
    'Students are required to speak English while at school.',
    'Students must maintain a minimum of 90% attendance to qualify for promotion to the next class. Any student who is absent for 14 consecutive days without authorization may be removed from the school register, including cases related to non-payment of school fees.'],
    admissionsLabel: 'Admissions', admissionsHeading: 'Join the Frozen Mountain Family',
    admissionsSub: 'Our admissions process is simple, transparent, and designed to welcome every family warmly.',
    admissionInfoTitle: 'Important Admission Information',
    admissionInfo1: 'The official admission form is completed physically at the school.',
    admissionInfo2: 'Payment for the admission form is made physically at the school.',
    admissionInfo3: 'Admission form / interview fee: TZS 10,000 — this single fee covers both the admission form and the interview.',
    admissionInfo4: 'Both boys and girls are welcome. Day and boarding options are available.',
    admissionInfo5: 'Students from Frozen Mountain Primary School may continue to Secondary School. Admission is also open to students from other primary schools.',
    admissionInfo6: 'The school is open to students from all backgrounds, regardless of gender, religion, or social background.',
    onlineFormTitle: 'Online Application (Pre-Registration)',
    onlineFormSub: 'Submit your interest online. The school will contact you to arrange an interview. The official admission form and fee (TZS 10,000) are completed at the school.',
    gradeLabel: 'Grade / Level Your Child (Ward) is Applying For *', gradeSelect: 'Select grade/level',
    parentNameLabel: 'Parent / Guardian Name *', childNameLabel: 'Child\'s / Ward\'s Name *',
    phoneLabel: 'Parent / Guardian Phone Number *', emailLabel: 'Email Address (optional)',
    interviewDateLabel: 'Preferred Interview Date *', interviewTimeLabel: 'Preferred Interview Time *',
    notesLabel: 'Additional Notes', notesPlaceholder: 'Any special requirements or additional information...',
    submitBtn: 'Submit Application', submittedTitle: 'Application Submitted!',
    submittedMsg: 'Thank you for your interest in Frozen Mountain School. We will review your application and contact you via phone to arrange an interview.',
    submittedNote: 'Please note: The official admission form and interview fee of TZS 10,000 are completed at the school.',
    submitAnother: 'Submit Another Application',
    leadershipLabel: 'Leadership', leadershipHeading: 'School Leadership Structure',
    leadershipSub: 'Our dedicated leadership team ensures the highest standards of education and school management.',
    contactLabel: 'Get in Touch', contactHeading: 'We\'d Love to Hear From You',
    contactSub: 'Whether you have questions about admissions, our programmes, or want to schedule a school visit — our team is ready to assist.',
    locationLabel: 'Location', locationValue: 'King\'anzi "A", Kwembe Ward, Ubungo District, Dar es Salaam',
    phoneLabel2: 'Phone', emailLabel2: 'Email', hoursLabel: 'School Hours', hoursValue: 'Mon–Fri: 7:00 AM – 4:00 PM',
    followLabel: 'Follow Us', sendMsgTitle: 'Send Us a Message', yourNameLabel: 'Your Name *',
    msgPhoneLabel: 'Phone Number', msgEmailLabel: 'Email Address *', subjectLabel: 'Subject *',
    messageLabel: 'Message *', msgPlaceholder: 'How can we help you?', sendBtn: 'Send Message',
    msgSentTitle: 'Message Sent!', msgSentSub: 'Thank you for reaching out. We will get back to you within 24 hours.',
    sendAnother: 'Send Another Message',
    footerTagline: 'Dedicated to providing quality, accessible education to students from all backgrounds — through classroom learning, sports, extracurricular activities, guidance and counselling, and personal development.',
    quickLinks: 'Quick Links', footerContact: 'Contact',
    copyright: '© 2025 Frozen Mountain Nursery & Primary School. All rights reserved.',
    privacyPolicy: 'Privacy Policy', termsOfUse: 'Terms of Use',
    campusLifeLabel: 'Campus Life', campusLifeHeading: 'Life at Frozen Mountain',
    campusLifeSub: 'Every day is filled with discovery, laughter, and growth.',
    academicsLabel: 'Academic Programmes', academicsHeading: 'World-Class Education at Every Stage',
    academicsSub: 'From Nursery through Primary and into our upcoming Secondary Division — a seamless, high-quality educational journey.',
    keySubjects: 'Key Subjects & Areas', applyFor: 'Apply for', comingSoon: 'Launching Soon — Stay Tuned',
    activitiesLabel: 'Co-Curricular Activities', activitiesHeading: 'Beyond the Classroom',
    activitiesSub: 'Education extends beyond textbooks. Our rich programme develops well-rounded, confident, and socially responsible individuals.',
    facilitiesLabel: 'Our Facilities', facilitiesHeading: 'A World-Class Learning Environment',
    facilitiesSub: 'Our campus is designed to inspire, engage, and support every aspect of a child\'s development — academic, physical, creative, and social.',
    safeSecure: 'Safe & Secure', safeSecureSub: '24/7 campus security & CCTV monitoring',
    testimonialsLabel: 'Parent Testimonials', testimonialsHeading: 'Trusted by Families Who Care',
    familiesTrust: '500+ Families', familiesTrustSub: 'Trust Frozen Mountain',
    subjectOptions: ['Admissions Enquiry', 'Academic Programmes', 'School Fees', 'Schedule a School Visit', 'Other']
  },
  sw: {
    langToggle: 'EN', langLabel: 'English',
    admissionsOpen: 'Usajili Wazi — Mwaka wa Masomo 2025/2026',
    heroTitle1: 'Mahali Kila', heroTitle2: 'Mtoto Anapata', heroTitle3: 'Njia Yake',
    heroSub: 'Shule ya Chekechea, Msingi na Sekondari ya Frozen Mountain — kukuza akili za udadisi, kujenga tabia imara, na kuhamasisha upendo wa kujifunza maishani.',
    dayBoarding: 'Shule ya Siku na Bweni', applyBtn: 'Omba Udahili', discoverBtn: 'Gundua Shule Yetu',
    aboutLabel: 'Hadithi Yetu', aboutHeading: 'Shule Inayokua na Maono ya Ubora',
    aboutP1: 'Shule ya Chekechea na Msingi ya Frozen Mountain ni taasisi ya elimu inayokua iliyoko King\'anzi A, Kata ya Kwembe, Wilaya ya Ubungo, Dar es Salaam. Shule inapanua huduma zake za elimu kujumuisha Elimu ya Sekondari ya Kawaida kutoka Kidato cha Kwanza hadi cha Nne, kuunda safari ya kujifunza inayoendelea kwa wanafunzi.',
    aboutP2: 'Shule inafikiwa kwa urahisi kutoka Ilala kupitia Kinyerezi, na kutoka Ubungo kupitia Mbezi Mwisho. Iko mbali na kelele na msongamano wa maeneo ya biashara, mahali panatoa mazingira ya amani na ya karibu ambapo wanafunzi wanaweza kuzingatia masomo yao.',
    visionLabel: 'Maono', visionText: 'Kuwa kituo cha ubora katika kukuza elimu bora inayoshindana ndani na nje ya nchi.',
    missionLabel: 'Dhamira', missionText: 'Kukuza watu waliokamilika, wenye ujasiri, na wanaowajibika ambao wanajitahidi kufikia uwezo wao kamili, kwa kutoa mazingira ya kujifunza yanayokaribisha, yenye furaha, na yanayounga mkono ambapo kila mtu ni sawa na mafanikio yote yanaadhimishwa.',
    exploreBtn: 'Chunguza Programu Zetu',
    rulesLabel: 'Kanuni na Taratibu za Shule', rulesHeading: 'Kanuni na Taratibu',
    rulesSub: 'Wanafunzi wote wanatarajiwa kuzingatia kanuni hizi kuhakikisha mazingira salama, ya heshima, na ya kujifunza kwa ufanisi.',
    rules: [
    'Wanafunzi wote lazima wahudhirie shule mara kwa mara.',
    'Wanafunzi wanahitajika kuwa wachapakazi daima.',
    'Shule inaanza saa 1:30 asubuhi.',
    'Lango la shule litafungwa saa 3:00 asubuhi; wanafunzi wanaofika baada ya wakati huu hawataruhusiwa kuingia.',
    'Wanafunzi lazima wakae kimya, wawe makini, na wawe na tabia nzuri wakati wa masomo.',
    'Wanafunzi lazima wavae sare ya shule safi na kudumisha viwango vya juu vya usafi wa kibinafsi.',
    'Kusuka nywele kunaruhusiwa kwa wasichana; wavulana lazima waweke nywele zao fupi na nadhifu.',
    'Wanafunzi hawaruhusiwi kuleta vitu vya thamani au kiasi kikubwa cha pesa shuleni.',
    'Matumizi ya lugha chafu au ya matusi yamepigwa marufuku kabisa. Mwanafunzi yeyote anayeiba au kushiriki katika mapigano yanayosababisha majeraha makubwa kwa wengine anaweza kufukuzwa shuleni.',
    'Wanafunzi lazima waheshimu walimu, wazee, na alama za kitaifa na za shule.',
    'Wanafunzi lazima waweke mazingira ya shule safi na wasiharibu mali yoyote ya shule.',
    'Wanafunzi wanawajibika kutunza vitu vyao vya kibinafsi.',
    'Wanafunzi hawaruhusiwi kuondoka kwenye eneo la shule wakati wa masomo bila ruhusa.',
    'Wanafunzi wanahitajika kuzungumza Kiingereza wakiwa shuleni.',
    'Wanafunzi lazima wadumishe angalau 90% ya mahudhurio ili kustahili kupandishwa darasa. Mwanafunzi yeyote ambaye hayupo kwa siku 14 mfululizo bila idhini anaweza kuondolewa kwenye rejista ya shule, ikiwa ni pamoja na kesi zinazohusiana na kutolipa ada za shule.'],
    admissionsLabel: 'Udahili', admissionsHeading: 'Jiunge na Familia ya Frozen Mountain',
    admissionsSub: 'Mchakato wetu wa udahili ni rahisi, wazi, na umeundwa kukaribisha kila familia kwa upole.',
    admissionInfoTitle: 'Taarifa Muhimu za Udahili',
    admissionInfo1: 'Fomu rasmi ya udahili inajazwa kimwili shuleni.',
    admissionInfo2: 'Malipo ya fomu ya udahili yanafanywa kimwili shuleni.',
    admissionInfo3: 'Ada ya fomu ya udahili / mahojiano: TZS 10,000 — ada hii moja inashughulikia fomu ya udahili na mahojiano.',
    admissionInfo4: 'Wavulana na wasichana wote wanakaribisha. Chaguo za siku na bweni zinapatikana.',
    admissionInfo5: 'Wanafunzi kutoka Shule ya Msingi ya Frozen Mountain wanaweza kuendelea hadi Shule ya Sekondari. Udahili pia uko wazi kwa wanafunzi kutoka shule nyingine za msingi.',
    admissionInfo6: 'Shule iko wazi kwa wanafunzi kutoka asili zote, bila kujali jinsia, dini, au hali ya kijamii.',
    onlineFormTitle: 'Maombi ya Mtandaoni (Usajili wa Awali)',
    onlineFormSub: 'Wasilisha nia yako mtandaoni. Shule itawasiliana nawe kupanga mahojiano. Fomu rasmi ya udahili na ada (TZS 10,000) zinakamilishwa shuleni.',
    gradeLabel: 'Darasa / Kiwango Kinachoombiwa *', gradeSelect: 'Chagua darasa/kiwango',
    parentNameLabel: 'Jina la Mzazi / Mlezi *', childNameLabel: 'Jina la Mtoto / Mwanafunzi *',
    phoneLabel: 'Nambari ya Simu ya Mzazi / Mlezi *', emailLabel: 'Anwani ya Barua Pepe (si lazima)',
    interviewDateLabel: 'Tarehe Inayopendelewa ya Mahojiano *', interviewTimeLabel: 'Wakati Unaopendelewa wa Mahojiano *',
    notesLabel: 'Maelezo ya Ziada', notesPlaceholder: 'Mahitaji maalum au taarifa za ziada...',
    submitBtn: 'Wasilisha Maombi', submittedTitle: 'Maombi Yamewasilishwa!',
    submittedMsg: 'Asante kwa nia yako katika Shule ya Frozen Mountain. Tutapitia maombi yako na kuwasiliana nawe kwa simu kupanga mahojiano.',
    submittedNote: 'Tafadhali kumbuka: Fomu rasmi ya udahili na ada ya mahojiano ya TZS 10,000 zinakamilishwa shuleni.',
    submitAnother: 'Wasilisha Maombi Mengine',
    leadershipLabel: 'Uongozi', leadershipHeading: 'Muundo wa Uongozi wa Shule',
    leadershipSub: 'Timu yetu ya uongozi iliyojitolea inahakikisha viwango vya juu vya elimu na usimamizi wa shule.',
    contactLabel: 'Wasiliana Nasi', contactHeading: 'Tungependa Kusikia Kutoka Kwako',
    contactSub: 'Iwe una maswali kuhusu udahili, programu zetu, au unataka kupanga ziara ya shule — timu yetu iko tayari kusaidia.',
    locationLabel: 'Mahali', locationValue: 'King\'anzi "A", Kata ya Kwembe, Wilaya ya Ubungo, Dar es Salaam',
    phoneLabel2: 'Simu', emailLabel2: 'Barua Pepe', hoursLabel: 'Masaa ya Shule', hoursValue: 'Jumatatu–Ijumaa: 7:00 AM – 4:00 PM',
    followLabel: 'Tufuate', sendMsgTitle: 'Tutumie Ujumbe', yourNameLabel: 'Jina Lako *',
    msgPhoneLabel: 'Nambari ya Simu', msgEmailLabel: 'Anwani ya Barua Pepe *', subjectLabel: 'Mada *',
    messageLabel: 'Ujumbe *', msgPlaceholder: 'Tunaweza kukusaidia vipi?', sendBtn: 'Tuma Ujumbe',
    msgSentTitle: 'Ujumbe Umetumwa!', msgSentSub: 'Asante kwa kuwasiliana nasi. Tutajibu ndani ya masaa 24.',
    sendAnother: 'Tuma Ujumbe Mwingine',
    footerTagline: 'Imejitolea kutoa elimu bora, inayopatikana kwa wanafunzi kutoka asili zote — kupitia masomo darasani, michezo, shughuli za ziada, mwongozo na ushauri, na maendeleo ya kibinafsi.',
    quickLinks: 'Viungo vya Haraka', footerContact: 'Mawasiliano',
    copyright: '© 2025 Shule ya Chekechea na Msingi ya Frozen Mountain. Haki zote zimehifadhiwa.',
    privacyPolicy: 'Sera ya Faragha', termsOfUse: 'Masharti ya Matumizi',
    campusLifeLabel: 'Maisha ya Kampasi', campusLifeHeading: 'Maisha katika Frozen Mountain',
    campusLifeSub: 'Kila siku imejaa ugunduzi, kicheko, na ukuaji.',
    academicsLabel: 'Programu za Masomo', academicsHeading: 'Elimu ya Kiwango cha Dunia katika Kila Hatua',
    academicsSub: 'Kutoka Chekechea hadi Msingi na hadi Sekondari inayokuja — safari ya elimu ya hali ya juu inayoendelea.',
    keySubjects: 'Masomo na Maeneo Muhimu', applyFor: 'Omba kwa', comingSoon: 'Inakuja Hivi Karibuni — Endelea Kuangalia',
    activitiesLabel: 'Shughuli za Ziada', activitiesHeading: 'Zaidi ya Darasa',
    activitiesSub: 'Elimu inaenea zaidi ya vitabu. Programu yetu tajiri inakuza watu waliokamilika, wenye ujasiri, na wanaowajibika kijamii.',
    facilitiesLabel: 'Miundombinu Yetu', facilitiesHeading: 'Mazingira ya Kujifunza ya Kiwango cha Dunia',
    facilitiesSub: 'Kampasi yetu imeundwa kuhamasisha, kushirikisha, na kusaidia kila kipengele cha maendeleo ya mtoto — kielimu, kimwili, kibunifu, na kijamii.',
    safeSecure: 'Salama na Imara', safeSecureSub: 'Usalama wa kampasi 24/7 na ufuatiliaji wa CCTV',
    testimonialsLabel: 'Ushuhuda wa Wazazi', testimonialsHeading: 'Wazazi Wanaotuamini',
    familiesTrust: 'Familia 500+', familiesTrustSub: 'Wanaamini Frozen Mountain',
    subjectOptions: ['Maswali ya Udahili', 'Programu za Masomo', 'Ada za Shule', 'Panga Ziara ya Shule', 'Nyingine']
  }
};

// ─── Data ─────────────────────────────────────────────────────────────────────
const NAV_ITEMS: NavItem[] = [
{ label: 'Home', href: '#home' },
{ label: 'About', href: '#about' },
{ label: 'Academics', href: '#academics' },
{ label: 'Rules', href: '#rules' },
{ label: 'Admissions', href: '#admissions' },
{ label: 'Facilities', href: '#facilities' },
{ label: 'Leadership', href: '#leadership' },
{ label: 'Contact', href: '#contact' }];

const STATS: StatItem[] = [
{ value: '500+', label: 'Enrolled Students',
  icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg> },
{ value: '40+', label: 'Qualified Teachers',
  icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg> },
{ value: '15+', label: 'Years of Excellence',
  icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg> },
{ value: '98%', label: 'Parent Satisfaction',
  icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg> }];

const ACADEMIC_PROGRAMS: AcademicProgram[] = [
{ id: 'nursery', badge: 'Ages 2–4', title: 'Nursery Division', ageRange: 'Ages 2 – 4 Years',
  description: 'Our Nursery programme nurtures curiosity and creativity in a warm, play-based environment. Children develop foundational social, emotional, and cognitive skills through guided exploration, storytelling, music, and hands-on activities that spark a lifelong love of learning.',
  subjects: ['Play-Based Learning', 'Language & Literacy', 'Numeracy Basics', 'Arts & Crafts', 'Music & Movement', 'Social Skills'],
  image: "/assets/images/frozen_mountain_nursery.png",
  alt: 'Young African children in Frozen Mountain red tartan plaid uniforms engaged in creative play-based learning activities in a bright, colourful nursery classroom',
  badgeColor: '#6E1220' },
{ id: 'primary', badge: 'Ages 5–12', title: 'Primary Division', ageRange: 'Ages 5 – 12 Years',
  description: 'Our Primary programme delivers a rigorous, well-rounded curriculum that builds academic excellence alongside character development. We combine modern teaching methods with strong values to prepare students for secondary education and beyond.',
  subjects: ['English Language', 'Mathematics', 'Science', 'Social Studies', 'Kiswahili', 'ICT & Computing', 'Physical Education', 'Religious Studies'],
  image: "/assets/images/frozen_mountain_primary.png",
  alt: 'African primary school students in Frozen Mountain red tartan plaid uniforms attentively learning in a well-equipped modern classroom with a dedicated teacher',
  badgeColor: '#0A1830' },
{ id: 'secondary', badge: 'Form I–IV', title: 'Secondary Division', ageRange: 'Form I – Form IV',
  description: 'We are proud to announce the upcoming launch of our Secondary Division (Form I to Form IV) — a natural progression for our growing family of learners. Students from Frozen Mountain Primary School will have the opportunity to continue their education here, while admission is also open to students from other primary schools.',
  subjects: ['Advanced Sciences', 'Advanced Mathematics', 'Humanities', 'Business Studies', 'Technology', 'Languages', 'Arts & Design', 'Career Guidance'],
  image: "/assets/images/frozen_mountain_secondary.png",
  alt: 'African secondary school students in Frozen Mountain red tartan plaid uniforms in a science laboratory conducting experiments under teacher supervision',
  badgeColor: '#1F4B3F', comingSoon: true }];

const ACTIVITIES: Activity[] = [
{ icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" /></svg>,
  title: 'Music & Performing Arts',
  description: 'Choir, drama, dance, and instrumental music — students perform at school events and community functions, building confidence and creative expression.',
  image: "/assets/images/frozen_mountain_music.png",
  alt: 'African children in Frozen Mountain uniforms performing music and singing in a school concert with colourful stage lighting' },
{ icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
  title: 'Sports & Athletics',
  description: 'Football, netball, athletics, and indoor games that promote teamwork, discipline, and physical fitness in every student.',
  image: "/assets/images/frozen_mountain_sports_grounds.png",
  alt: 'Frozen Mountain School students in navy and red tracksuits playing football on the school sports field' },
{ icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>,
  title: 'Science & Innovation',
  description: 'Hands-on experiments, STEM projects that ignite curiosity and develop critical thinking from an early age.',
  image: "/assets/images/frozen_mountain_science.png",
  alt: 'African students in Frozen Mountain uniforms conducting science experiments with colourful liquids and lab equipment in a school laboratory' },
{ icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>,
  title: 'Reading & Debate Club',
  description: 'Structured reading programmes and debate competitions that build vocabulary, critical thinking, and public speaking confidence.',
  image: "/assets/images/frozen_mountain_library.png",
  alt: 'African students in Frozen Mountain uniforms reading books and engaged in discussion in a well-stocked school library' },
{ icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>,
  title: 'Community Service',
  description: 'Regular outreach and charity drives that instil compassion, social responsibility, and servant leadership in every student.',
  image: "/assets/images/frozen_mountain_community.png",
  alt: 'African school students in Frozen Mountain uniforms participating in community service and charity activities together' },
{ icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
  title: 'ICT & Digital Literacy',
  description: 'Age-appropriate computer education, coding basics, and digital citizenship preparing students for a technology-driven world.',
  image: "/assets/images/frozen_mountain_ict.png",
  alt: 'African students in Frozen Mountain uniforms using computers and tablets in a modern school ICT laboratory' }];

interface FacilityX extends Facility { accent: string; accentPale: string; }
const FACILITIES: FacilityX[] = [
{ title: 'Modern Classrooms',
  description: 'Spacious, well-ventilated classrooms equipped with smart boards, learning aids, and child-friendly furniture designed to inspire focused learning.',
  image: "/assets/images/frozen_mountain_classroom.png",
  alt: 'Bright and modern African school classroom with smart board and comfortable student desks arranged for collaborative learning',
  badge: 'Learning Spaces', accent: '#6E1220', accentPale: '#F7E9EA' },
{ title: 'Science Laboratory',
  description: 'A fully equipped science lab where students conduct experiments, develop analytical skills, and discover the wonders of the natural world.',
  image: "/assets/images/frozen_mountain_lab.png",
  alt: 'Well-equipped African school science laboratory with microscopes, experiment stations, and safety equipment',
  badge: 'STEM', accent: '#1F4B3F', accentPale: '#E7F0EB' },
{ title: 'Library & Resource Centre',
  description: 'A well-stocked library with thousands of books, digital resources, and quiet reading spaces that cultivate a lifelong love of learning.',
  image: "/assets/images/frozen_mountain_library_facility.png",
  alt: 'African school library with rows of colourful books and comfortable reading areas for students of all ages',
  badge: 'Knowledge Hub', accent: '#0A1830', accentPale: '#E7EAF2' },
{ title: 'Sports Grounds',
  description: 'Expansive outdoor spaces including a football pitch, netball courts, athletics track, and age-appropriate playground equipment.',
  image: "/assets/images/frozen_mountain_sports_grounds.png",
  alt: 'African school sports grounds with students in red and blue-black tracksuits playing football and doing sports activities',
  badge: 'Recreation', accent: '#B8923D', accentPale: '#F8EFD9' }];

const TESTIMONIALS: Testimonial[] = [
{ quote: 'Frozen Mountain has transformed my daughter completely. The teachers are dedicated, caring, and truly invested in every child\'s success. She looks forward to school every single day.',
  name: 'Mrs. Amina Hassan', role: 'Parent — Nursery Division', initials: 'AH', color: '#6E1220' },
{ quote: 'The academic standard here is exceptional. My son\'s performance improved dramatically within one term. The school\'s motto truly reflects how they operate.',
  name: 'Mr. John Mwangi', role: 'Parent — Primary Division', initials: 'JM', color: '#0A1830' },
{ quote: 'What sets Frozen Mountain apart is the balance between academics and character development. My children are not just learning — they are growing into confident individuals.',
  name: 'Mrs. Grace Kimani', role: 'Parent — Primary Division', initials: 'GK', color: '#1F4B3F' },
{ quote: 'The facilities are outstanding and the environment is safe and nurturing. As a parent, I have complete peace of mind knowing my children are in such capable hands.',
  name: 'Mr. David Osei', role: 'Parent — Nursery Division', initials: 'DO', color: '#B8923D' }];

const CAMPUS_GALLERY = [
{ src: "/assets/images/frozen_mountain_gallery1.png", alt: 'African students in Frozen Mountain uniforms collaborating on a group project in a bright modern classroom' },
{ src: "/assets/images/frozen_mountain_gallery2.png", alt: 'African teacher guiding a young student in Frozen Mountain uniform through a reading exercise with care and patience' },
{ src: "/assets/images/frozen_mountain_gallery6.png", alt: 'African school choir in Frozen Mountain uniforms performing on stage at the annual cultural day celebration' },
{ src: "/assets/images/frozen_mountain_primary.png", alt: 'African primary students in Frozen Mountain uniforms engaged in attentive classroom learning with their teacher' },
{ src: "/assets/images/frozen_mountain_library.png", alt: 'African students in Frozen Mountain uniforms reading books in the school library surrounded by colourful shelves' },
{ src: "/assets/images/frozen_mountain_gallery4.png", alt: 'African nursery children in Frozen Mountain uniforms enjoying creative arts and crafts activities together' },
{ src: "/assets/images/frozen_mountain_gallery5.png", alt: 'African students in Frozen Mountain uniforms in science lab conducting experiments with teacher supervision' },
{ src: "/assets/images/frozen_mountain_gallery8.png", alt: 'Young African learners in Frozen Mountain uniforms exploring science with colourful experiments and curiosity' },
{ src: "/assets/images/frozen_mountain_gallery6.png", alt: 'African school choir in Frozen Mountain uniforms performing on stage at the annual cultural day celebration' },
{ src: "/assets/images/frozen_mountain_gallery7.png", alt: 'African students in Frozen Mountain uniforms using computers in the school ICT lab for digital learning' }];

const GRADE_OPTIONS = [
'Nursery (Baby Class)', 'Nursery (Middle Class)', 'Nursery (Top Class)',
'Standard 1', 'Standard 2', 'Standard 3', 'Standard 4', 'Standard 5', 'Standard 6', 'Standard 7',
'Form I (Secondary)', 'Form II (Secondary)', 'Form III (Secondary)', 'Form IV (Secondary)'];

const LEADERSHIP_TIERS: { role: string; accent: string }[][] = [
  [{ role: 'Director', accent: '#0A1830' }],
  [{ role: 'School Manager', accent: '#6E1220' }],
  [{ role: 'Parent Committee', accent: '#1F4B3F' }, { role: 'Bursar', accent: '#1F4B3F' }, { role: 'Head Teacher', accent: '#1F4B3F' }],
  [{ role: 'Academic Teacher', accent: '#B8923D' }, { role: 'Disciplinary Teacher', accent: '#B8923D' }, { role: 'Social Teacher', accent: '#B8923D' }],
];

// ─── Main Component ────────────────────────────────────────────────────────────
export default function HomePage() {
  const [lang, setLang] = useState<Language>('en');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [activeProgram, setActiveProgram] = useState('nursery');
  const [activeActivity, setActiveActivity] = useState(0);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const t = T[lang];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }); },
      { threshold: 0.06, rootMargin: '0px 0px -30px 0px' }
    );
    const selectors = ['.animate-on-scroll', '.slide-from-left', '.slide-from-right', '.scale-in', '.fade-blur-in', '.stagger-children', '.section-wipe', '.split-text-target'];
    const elements = document.querySelectorAll(selectors.join(','));
    elements.forEach((el) => observerRef.current?.observe(el));
    return () => observerRef.current?.disconnect();
  }, []);

  useEffect(() => {
    const ids = ['home', 'about', 'academics', 'rules', 'admissions', 'activities', 'facilities', 'leadership', 'contact'];
    const obs = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); }); },
      { threshold: 0.25 }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const handleNavClick = useCallback((href: string) => {
    setMobileOpen(false);
    const el = document.getElementById(href.replace('#', ''));
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleApplicationSubmit = (e: React.FormEvent) => { e.preventDefault(); setFormSubmitted(true); };
  const handleContactSubmit = (e: React.FormEvent) => { e.preventDefault(); setContactSubmitted(true); };

  const currentProgram = ACADEMIC_PROGRAMS.find((p) => p.id === activeProgram) || ACADEMIC_PROGRAMS[0];

  const navLabels: Record<string, string> = {
    '#home': lang === 'sw' ? 'Nyumbani' : 'Home',
    '#about': lang === 'sw' ? 'Kuhusu' : 'About',
    '#academics': lang === 'sw' ? 'Masomo' : 'Academics',
    '#rules': lang === 'sw' ? 'Kanuni' : 'Rules',
    '#admissions': lang === 'sw' ? 'Udahili' : 'Admissions',
    '#facilities': lang === 'sw' ? 'Miundombinu' : 'Facilities',
    '#leadership': lang === 'sw' ? 'Uongozi' : 'Leadership',
    '#contact': lang === 'sw' ? 'Mawasiliano' : 'Contact'
  };

  return (
    <div className="min-h-screen bg-cream font-body overflow-x-hidden">

      {/* ─── HEADER (Sticky) ─────────────────────────────────────────────────── */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-white py-5'}`}>
        <div className="plaid-strip absolute top-0 left-0 right-0" />
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between">
          <a href="#home" onClick={(e) => {e.preventDefault();handleNavClick('#home');}} className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0 ring-1 ring-red/40 group-hover:ring-red/70 transition-all duration-300">
              <Image src="/assets/images/8CFC282C-7C5C-4467-99B1-F12D8B76A0FB-1787692247172.jpg" alt="Frozen Mountain Nursery & Primary School logo" width={40} height={40} className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-extrabold text-[13px] text-ink tracking-tight">Frozen Mountain</span>
              <span className="font-body font-medium text-[9px] text-red tracking-[0.18em] uppercase mt-0.5">Nursery, Primary &amp; Secondary</span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-6">
            <ul className="flex items-center gap-5">
              {NAV_ITEMS.map((item) =>
              <li key={item.href}>
                  <a href={item.href} onClick={(e) => {e.preventDefault();handleNavClick(item.href);}}
                className={`text-[13px] font-medium transition-all duration-200 relative pb-0.5 underline-reveal ${activeSection === item.href.replace('#', '') ? 'text-red' : 'text-ink/70 hover:text-ink'}`}>
                    {navLabels[item.href] || item.label}
                    {activeSection === item.href.replace('#', '') &&
                  <span className="absolute -bottom-0.5 left-0 w-full h-[1.5px] bg-red rounded-full" />
                  }
                  </a>
                </li>
              )}
            </ul>
            <button
              onClick={() => setLang(lang === 'en' ? 'sw' : 'en')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-blue/40 text-blue-light hover:bg-blue/10 transition-all duration-200 text-[12px] font-bold"
              aria-label="Toggle language">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" /></svg>
              {t.langToggle}
            </button>
            <button onClick={() => handleNavClick('#admissions')}
            className="bg-red text-white hover:bg-red-light rounded px-6 h-10 text-[13px] font-bold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-crimson-sm">
              {t.applyBtn}
            </button>
          </nav>

          <div className="flex items-center gap-3 lg:hidden">
            <button
              onClick={() => setLang(lang === 'en' ? 'sw' : 'en')}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-blue/40 text-blue-light text-[11px] font-bold">
              {t.langToggle}
            </button>
            <button className="p-2 text-ink" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
              {mobileOpen ?
              <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg> :
              <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="18" y2="18" /></svg>
              }
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300 ${mobileOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setMobileOpen(false)} />
      <div className={`fixed top-0 right-0 bottom-0 w-[82%] max-w-sm bg-ink z-50 lg:hidden transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="px-7 pt-7 pb-5 flex items-center justify-between border-b border-white/8">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg overflow-hidden ring-1 ring-red/40">
              <Image src="/assets/images/8CFC282C-7C5C-4467-99B1-F12D8B76A0FB-1787692247172.jpg" alt="School logo" width={36} height={36} className="w-full h-full object-cover" />
            </div>
            <span className="font-display font-bold text-white text-sm">Frozen Mountain</span>
          </div>
          <button onClick={() => setMobileOpen(false)} className="p-1.5 text-white/60 hover:text-white rounded-lg hover:bg-white/5 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-6">
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item, i) =>
            <li key={item.href}>
                <a href={item.href} onClick={(e) => {e.preventDefault();handleNavClick(item.href);}}
              className={`flex items-center w-full px-4 py-3.5 rounded-xl text-[15px] font-medium transition-all duration-200 ${activeSection === item.href.replace('#', '') ? 'bg-white/8 text-white' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
              style={{ transitionDelay: `${i * 40}ms` }}>
                  {activeSection === item.href.replace('#', '') && <span className="w-1 h-4 bg-red rounded-full mr-3 flex-shrink-0" />}
                  {navLabels[item.href] || item.label}
                </a>
              </li>
            )}
          </ul>
        </div>
        <div className="px-7 pb-10 pt-5 border-t border-white/8">
          <button onClick={() => handleNavClick('#admissions')}
          className="w-full bg-red text-white hover:bg-red-light rounded-2xl h-13 text-[15px] font-bold transition-all duration-300 shadow-crimson py-4">
            {t.applyBtn}
          </button>
        </div>
      </div>

      {/* ─── HERO — light editorial ground, organic blob photograph ──────────── */}
      <section id="home" className="relative pt-36 pb-0 md:pt-44 bg-cream overflow-hidden plaid-texture-light">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 relative z-10">
              <span className="hero-badge-enter kicker text-red border-red/30 mb-7">{t.admissionsOpen}</span>
              <h1 className="hero-title-enter text-[44px] sm:text-[58px] md:text-[76px] font-display font-normal text-ink tracking-[-0.015em] leading-[0.98] mb-7">
                <span>{t.heroTitle1}</span>{' '}
                <span className="accent-italic text-red">{t.heroTitle2}</span>
                <br />
                <span>{t.heroTitle3}</span>
              </h1>
              <p className="hero-sub-enter text-stone-500 text-base md:text-lg leading-relaxed mb-9 max-w-[420px]">{t.heroSub}</p>
              <div className="hero-cta-enter flex flex-wrap items-center gap-8 mb-14">
                <button onClick={() => handleNavClick('#admissions')} className="btn-primary">
                  {t.applyBtn}
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="m9 18 6-6-6-6" /></svg>
                </button>
                <button onClick={() => handleNavClick('#about')} className="link-ghost text-ink border-ink/30 hover:border-ink">
                  {t.discoverBtn}
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="m9 18 6-6-6-6" /></svg>
                </button>
              </div>
              <div className="hero-sub-enter hidden sm:flex items-center gap-6 pb-10 border-t border-stone-200 pt-7">
                {['Ministry Accredited', 'Day & Boarding', 'NECTA Curriculum', '500+ Families'].map((mark, i) => (
                  <span key={mark} className={`text-stone-400 text-[11px] font-bold tracking-[0.14em] uppercase ${i > 0 ? 'border-l border-stone-200 pl-6' : ''}`}>{mark}</span>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6 relative hero-mosaic-enter">
              <div className="relative h-[420px] sm:h-[520px] md:h-[600px]">
                <div className="blob-frame absolute inset-0 shadow-premium-lg">
                  <Image src="/assets/images/frozen_mountain_hero_classroom.png" alt="Primary school students in tartan uniforms attentively learning as their teacher guides a lesson" fill className="object-cover" priority />
                </div>
                <div className="hidden md:block absolute -bottom-6 -left-8 w-40 h-40 rounded-full overflow-hidden border-[6px] border-cream shadow-premium">
                  <Image src="/assets/images/frozen_mountain_gallery4.png" alt="Frozen Mountain nursery children enjoying creative arts and crafts together" fill className="object-cover" />
                </div>
                <div className="absolute top-6 -right-4 md:right-2 bg-ink rounded-sm px-6 py-5 shadow-premium-lg">
                  <div className="font-display font-normal text-white text-3xl leading-none mb-1">15+</div>
                  <div className="text-white/50 text-[10px] tracking-[0.14em] uppercase">Years of Excellence</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="relative z-10 mt-16 md:mt-20 border-t border-stone-200 bg-white">
          <div className="max-w-7xl mx-auto px-5 md:px-8 py-8 flex flex-wrap">
            {STATS.map((stat, i) =>
            <div key={stat.label} className={`flex-1 min-w-[130px] px-6 first:pl-0 ${i > 0 ? 'border-l border-stone-200' : ''}`}>
                <div className="font-display font-normal text-ink text-[28px] md:text-[32px] leading-none mb-1.5">{stat.value}</div>
                <div className="text-stone-400 text-[11px] font-medium tracking-wide uppercase">{stat.label}</div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ─── ABOUT ───────────────────────────────────────────────────────────── */}
      <section id="about" className="py-24 md:py-32 bg-white overflow-hidden section-wipe">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            <div className="slide-from-left relative">
              <div className="grid grid-cols-12 gap-3 h-[520px]">
                <div className="col-span-7 relative rounded-2xl overflow-hidden img-card-elite">
                  <Image src="/assets/images/IMG_8363-1787769915789.PNG" alt="Frozen Mountain School students in uniform engaged in attentive learning in a bright classroom" fill className="object-cover object-top transition-transform duration-700 hover:scale-110" />
                </div>
                <div className="col-span-5 relative rounded-2xl overflow-hidden img-card-elite">
                  <Image src="/assets/images/IMG_8364-1787769922934.PNG" alt="Frozen Mountain School students collaborating and working together in a modern learning environment" fill className="object-cover transition-transform duration-700 hover:scale-110" />
                </div>
              </div>
              <div className="mt-3 bg-ink rounded-2xl p-6 flex items-center justify-between gap-6 scale-in">
                <div>
                  <div className="font-display font-normal text-white text-3xl leading-none mb-1">15+</div>
                  <div className="text-white/45 text-xs font-medium tracking-wide uppercase">Years of Excellence</div>
                </div>
                <div className="h-10 w-px bg-gold/20" />
                <div className="flex-1">
                  <div className="text-white text-sm font-semibold mb-0.5">Ministry Accredited</div>
                  <div className="text-white/45 text-xs">Ministry of Education, Tanzania</div>
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gold-light flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>
              </div>
            </div>
            <div className="slide-from-right">
              <span className="section-label block mb-4">{t.aboutLabel}</span>
              <h2 className="section-heading mb-6"><SplitText text={t.aboutHeading} delay={0} /></h2>
              <p className="text-stone-500 text-base leading-relaxed mb-4 fade-blur-in">{t.aboutP1}</p>
              <p className="text-stone-500 text-base leading-relaxed mb-6 fade-blur-in">{t.aboutP2}</p>
              <div className="space-y-4 mb-8 stagger-children">
                <div className="bg-cream rounded-2xl p-5 border border-stone-100 hover:border-red/20 hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 rounded-lg bg-red/15 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                    </div>
                    <span className="font-display font-bold text-ink text-sm">{t.visionLabel}</span>
                  </div>
                  <p className="text-stone-500 text-sm leading-relaxed">{t.visionText}</p>
                </div>
                <div className="bg-cream rounded-2xl p-5 border border-stone-100 hover:border-blue/30 hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 rounded-lg bg-blue/15 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-blue-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    </div>
                    <span className="font-display font-bold text-ink text-sm">{t.missionLabel}</span>
                  </div>
                  <p className="text-stone-500 text-sm leading-relaxed">{t.missionText}</p>
                </div>
              </div>
              <button onClick={() => handleNavClick('#academics')}
              className="inline-flex items-center gap-2 bg-blue text-white hover:bg-blue-light rounded px-7 py-3.5 text-sm font-bold transition-all duration-300 hover:-translate-y-1 hover:shadow-gold">
                {t.exploreBtn}
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="m9 18 6-6-6-6" /></svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CAMPUS LIFE — editorial spread ──────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-cream plaid-texture-light overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14 animate-on-scroll">
            <div>
              <span className="kicker text-red border-red/30 mb-4">{t.campusLifeLabel}</span>
              <h2 className="section-heading max-w-lg"><SplitText text={t.campusLifeHeading} delay={0} /></h2>
            </div>
            <p className="text-stone-500 text-sm max-w-xs leading-relaxed md:text-right fade-blur-in">{t.campusLifeSub}</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 slide-from-left">
              <div className="relative rounded-sm overflow-hidden h-[420px] md:h-[580px] img-card-elite">
                <Image src={CAMPUS_GALLERY[0].src} alt={CAMPUS_GALLERY[0].alt} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
                <div className="absolute bottom-7 left-7 right-7">
                  <span className="kicker text-gold-light border-gold/50 !pb-1.5 mb-3">Campus Life</span>
                  <p className="font-display italic text-white text-2xl md:text-[32px] leading-snug max-w-md">Learning in a nurturing environment, every single day.</p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 slide-from-right flex flex-col gap-5">
              <div className="relative rounded-sm overflow-hidden flex-1 min-h-[260px] img-card-elite">
                <Image src={CAMPUS_GALLERY[2].src} alt={CAMPUS_GALLERY[2].alt} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent" />
                <p className="absolute bottom-4 left-4 text-white font-display font-medium text-sm">Cultural Day performance</p>
              </div>
              <div className="relative rounded-sm overflow-hidden flex-1 min-h-[180px] img-card-elite">
                <Image src={CAMPUS_GALLERY[7].src} alt={CAMPUS_GALLERY[7].alt} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                <p className="absolute bottom-4 left-4 text-white font-display font-medium text-sm">Science &amp; curiosity</p>
              </div>
              <div className="bg-ink rounded-sm p-6 flex items-center gap-5">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-red flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <div>
                  <div className="font-display font-normal text-white text-3xl leading-none mb-1">500+</div>
                  <div className="text-white/45 text-[11px] tracking-wide uppercase">Families who trust Frozen Mountain</div>
                </div>
              </div>
            </div>
          </div>
          <div className="filmstrip-wrap mt-6">
            <div className="filmstrip-track">
              {[...CAMPUS_GALLERY, ...CAMPUS_GALLERY].map((img, i) => (
                <div key={i} className="filmstrip-frame" onClick={() => setLightbox(i % CAMPUS_GALLERY.length)}>
                  <Image src={img.src} alt={img.alt} fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-stone-200">
            <p className="text-stone-400 text-sm">Real moments from the Frozen Mountain campus — captured, not staged.</p>
            <button onClick={() => handleNavClick('#admissions')} className="btn-primary">
              {t.applyBtn}
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="m9 18 6-6-6-6" /></svg>
            </button>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="lightbox-overlay" onClick={() => setLightbox(null)}>
          <div className="lightbox-figure" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setLightbox(null)} aria-label="Close">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <Image src={CAMPUS_GALLERY[lightbox].src} alt={CAMPUS_GALLERY[lightbox].alt} width={1000} height={700} className="w-full h-auto rounded-sm" />
          </div>
        </div>
      )}

      {/* ─── ACADEMICS ───────────────────────────────────────────────────────── */}
      <section id="academics" className="py-24 md:py-32 bg-white section-wipe">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 animate-on-scroll">
            <div>
              <span className="section-label block mb-4">{t.academicsLabel}</span>
              <h2 className="section-heading max-w-lg"><SplitText text={t.academicsHeading} delay={0} /></h2>
            </div>
            <p className="text-stone-500 text-sm md:text-base leading-relaxed max-w-sm fade-blur-in">{t.academicsSub}</p>
          </div>
          <div className="flex gap-2 mb-10 flex-wrap stagger-children">
            {ACADEMIC_PROGRAMS.map((prog) =>
            <button key={prog.id} onClick={() => setActiveProgram(prog.id)}
            className={`px-5 py-2.5 rounded-full text-[13px] font-semibold transition-all duration-300 hover:-translate-y-0.5 ${activeProgram === prog.id ? 'bg-blue text-white shadow-sm' : 'bg-cream text-stone-600 border border-stone-200 hover:border-red/50 hover:text-red'}`}>
                {prog.title}
                {prog.comingSoon && <span className="ml-2 text-[10px] bg-red/15 text-red px-1.5 py-0.5 rounded-full font-bold">Soon</span>}
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-stretch">
            <div className="lg:col-span-3 slide-from-left">
              <div className="relative rounded-3xl overflow-hidden h-72 lg:h-full min-h-[320px] img-card-elite">
                <Image src={currentProgram.image} alt={currentProgram.alt} fill className="object-cover transition-transform duration-700 hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                <div className="absolute top-5 left-5">
                  <span className="inline-flex items-center px-3 py-1.5 rounded-xl text-white text-[11px] font-bold uppercase tracking-wider shadow-sm" style={{ backgroundColor: currentProgram.badgeColor }}>
                    {currentProgram.badge}
                  </span>
                </div>
                <div className="absolute bottom-5 left-5 right-5">
                  <h3 className="font-display font-extrabold text-white text-2xl tracking-tight">{currentProgram.title}</h3>
                  <p className="text-white/70 text-sm mt-1">{currentProgram.ageRange}</p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-2 slide-from-right bg-cream rounded-3xl p-7 flex flex-col">
              <p className="text-stone-500 text-sm leading-relaxed mb-6 flex-grow">{currentProgram.description}</p>
              <div className="mb-6">
                <h4 className="text-[11px] font-bold text-stone-400 uppercase tracking-[0.15em] mb-3">{t.keySubjects}</h4>
                <div className="flex flex-wrap gap-2 stagger-children">
                  {currentProgram.subjects.map((subject) =>
                  <span key={subject} className="px-3 py-1.5 bg-white rounded-lg text-[12px] font-medium text-stone-600 border border-stone-100 hover:border-blue/40 hover:text-blue hover:-translate-y-0.5 transition-all duration-200 cursor-default">
                      {subject}
                    </span>
                  )}
                </div>
              </div>
              {!currentProgram.comingSoon ?
              <button onClick={() => handleNavClick('#admissions')}
              className="w-full bg-red text-white hover:bg-red-light rounded-2xl py-3.5 text-sm font-bold transition-all duration-300 hover:shadow-crimson-sm hover:-translate-y-0.5">
                  {t.applyFor} {currentProgram.title}
                </button> :
              <div className="w-full flex items-center justify-center gap-2 px-5 py-3.5 bg-blue/8 border border-blue/20 rounded-2xl text-blue-light text-sm font-semibold">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  {t.comingSoon}
                </div>
              }
            </div>
          </div>
        </div>
      </section>

      {/* ─── SCHOOL RULES & REGULATIONS — light ──────────────────────────────── */}
      <section id="rules" className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 animate-on-scroll">
            <span className="kicker text-red border-red/30 mb-4 !inline-flex !justify-center">{t.rulesLabel}</span>
            <h2 className="section-heading mb-4"><SplitText text={t.rulesHeading} delay={0} /></h2>
            <p className="text-stone-500 text-base leading-relaxed fade-blur-in">{t.rulesSub}</p>
            <div className="flex items-center justify-center gap-3 mt-6">
              <button onClick={() => setLang('en')}
                className={`px-5 py-2 rounded text-[13px] font-semibold transition-all duration-300 ${lang === 'en' ? 'bg-red text-white' : 'border border-stone-200 text-stone-500 hover:text-ink hover:border-stone-300'}`}>
                English
              </button>
              <button onClick={() => setLang('sw')}
                className={`px-5 py-2 rounded text-[13px] font-semibold transition-all duration-300 ${lang === 'sw' ? 'bg-red text-white' : 'border border-stone-200 text-stone-500 hover:text-ink hover:border-stone-300'}`}>
                Kiswahili
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
            {t.rules.map((rule, i) =>
            <div key={i}
            className="flex items-start gap-4 bg-cream border border-stone-100 rounded-sm p-5 hover:border-red/30 hover:-translate-y-1 transition-all duration-300 animate-on-scroll"
            style={{ transitionDelay: `${i % 4 * 60}ms` }}>
                <div className="w-8 h-8 rounded-full bg-red/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="font-display font-bold text-red text-[12px]">{i + 1}</span>
                </div>
                <p className="text-stone-600 text-sm leading-relaxed">{rule}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ─── ADMISSIONS ──────────────────────────────────────────────────────── */}
      <section id="admissions" className="py-24 md:py-32 bg-cream section-wipe">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 animate-on-scroll">
            <span className="section-label block mb-4">{t.admissionsLabel}</span>
            <h2 className="section-heading mb-4"><SplitText text={t.admissionsHeading} delay={0} /></h2>
            <p className="text-stone-500 text-base leading-relaxed fade-blur-in">{t.admissionsSub}</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="slide-from-left">
              <div className="bg-ink rounded-3xl p-8 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-blue/20 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <h3 className="font-display font-extrabold text-white text-lg">{t.admissionInfoTitle}</h3>
                </div>
                <div className="bg-red/15 border border-red/30 rounded-2xl p-5 mb-6 hover:bg-red/20 transition-colors duration-300">
                  <div className="flex items-center gap-3 mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-red flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <span className="font-display font-extrabold text-red text-xl">TZS 10,000</span>
                  </div>
                  <p className="text-white/80 text-sm leading-relaxed">{t.admissionInfo3}</p>
                </div>
                <ul className="space-y-4 stagger-children">
                  {[t.admissionInfo1, t.admissionInfo2, t.admissionInfo4, t.admissionInfo5, t.admissionInfo6].map((info, i) =>
                  <li key={i} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-blue/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 text-blue-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                      </div>
                      <p className="text-white/70 text-sm leading-relaxed">{info}</p>
                    </li>
                  )}
                </ul>
                <div className="mt-8 pt-6 border-t border-white/10">
                  <p className="text-white/40 text-[11px] uppercase tracking-[0.15em] font-bold mb-3">Contact for Admissions</p>
                  <a href="tel:+255717437788" className="flex items-center gap-2 text-blue-light hover:text-blue transition-colors text-sm font-semibold mb-2 hover:translate-x-1 transition-transform duration-200">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                    +255 717 437 788
                  </a>
                  <a href="tel:+255767539963" className="flex items-center gap-2 text-blue-light hover:text-blue transition-colors text-sm font-semibold hover:translate-x-1 transition-transform duration-200">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                    +255 767 539 963
                  </a>
                </div>
              </div>
            </div>
            <div className="slide-from-right">
              <div className="bg-white rounded-3xl border border-stone-100 shadow-card p-7 md:p-8">
                {formSubmitted ?
                <div className="text-center py-10">
                    <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-5 scale-in visible">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <h3 className="font-display font-extrabold text-xl text-ink mb-2">{t.submittedTitle}</h3>
                    <p className="text-stone-500 text-sm max-w-sm mx-auto mb-4">{t.submittedMsg}</p>
                    <div className="bg-blue-pale rounded-2xl p-4 text-left max-w-sm mx-auto mb-6">
                      <p className="text-[12px] text-stone-600 font-medium leading-relaxed">
                        <strong className="text-ink">Note:</strong> {t.submittedNote}
                      </p>
                    </div>
                    <button onClick={() => setFormSubmitted(false)} className="btn-dark">{t.submitAnother}</button>
                  </div> :
                <form onSubmit={handleApplicationSubmit} className="space-y-5">
                    <div className="mb-4">
                      <h3 className="font-display font-extrabold text-lg text-ink mb-1">{t.onlineFormTitle}</h3>
                      <p className="text-stone-400 text-sm">{t.onlineFormSub}</p>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-stone-500 mb-1.5 uppercase tracking-[0.1em]">{t.gradeLabel}</label>
                      <select required className="input-field">
                        <option value="">{t.gradeSelect}</option>
                        {GRADE_OPTIONS.map((g) => <option key={g} value={g}>{g}</option>)}
                      </select>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold text-stone-500 mb-1.5 uppercase tracking-[0.1em]">{t.parentNameLabel}</label>
                        <input type="text" required placeholder="Full name" className="input-field" />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-stone-500 mb-1.5 uppercase tracking-[0.1em]">{t.childNameLabel}</label>
                        <input type="text" required placeholder="Full name" className="input-field" />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-stone-500 mb-1.5 uppercase tracking-[0.1em]">{t.phoneLabel}</label>
                        <input type="tel" required placeholder="+255 7XX XXX XXX" className="input-field" />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-stone-500 mb-1.5 uppercase tracking-[0.1em]">{t.emailLabel}</label>
                        <input type="email" placeholder="parent@example.com" className="input-field" />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-stone-500 mb-1.5 uppercase tracking-[0.1em]">{t.interviewDateLabel}</label>
                        <input type="date" required className="input-field" />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-stone-500 mb-1.5 uppercase tracking-[0.1em]">{t.interviewTimeLabel}</label>
                        <select required className="input-field">
                          <option value="">Select time</option>
                          <option value="08:00">8:00 AM</option>
                          <option value="09:00">9:00 AM</option>
                          <option value="10:00">10:00 AM</option>
                          <option value="11:00">11:00 AM</option>
                          <option value="14:00">2:00 PM</option>
                          <option value="15:00">3:00 PM</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-stone-500 mb-1.5 uppercase tracking-[0.1em]">{t.notesLabel}</label>
                      <textarea rows={3} placeholder={t.notesPlaceholder} className="input-field resize-none" />
                    </div>
                    <button type="submit" className="w-full bg-red text-white hover:bg-red-light rounded-2xl py-4 text-[14px] font-bold transition-all duration-300 hover:shadow-crimson-sm hover:-translate-y-0.5 active:scale-[0.99]">
                      {t.submitBtn}
                    </button>
                  </form>
                }
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── ACTIVITIES — expanding panel wall, light ground ─────────────────── */}
      <section id="activities" className="py-24 md:py-32 bg-cream overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 animate-on-scroll">
            <div>
              <span className="kicker text-red border-red/30 mb-4">{t.activitiesLabel}</span>
              <h2 className="section-heading max-w-lg"><SplitText text={t.activitiesHeading} delay={0} /></h2>
            </div>
            <p className="text-stone-500 text-sm md:text-base leading-relaxed max-w-sm fade-blur-in">{t.activitiesSub}</p>
          </div>

          <div className="hidden lg:flex gap-2 h-[560px] animate-on-scroll">
            {ACTIVITIES.map((activity, i) => {
              const isActive = activeActivity === i;
              return (
                <div key={activity.title} onMouseEnter={() => setActiveActivity(i)} onClick={() => setActiveActivity(i)}
                  className="relative overflow-hidden rounded-sm cursor-pointer transition-[flex-grow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ flexGrow: isActive ? 5 : 1, flexBasis: 0 }}>
                  <Image src={activity.image} alt={activity.alt} fill className={`object-cover transition-all duration-700 ${isActive ? 'scale-100 brightness-100 grayscale-0' : 'scale-110 brightness-[0.45] grayscale'}`} />
                  <div className={`absolute inset-0 bg-gradient-to-t transition-opacity duration-500 ${isActive ? 'from-ink/90 via-ink/20 to-transparent' : 'from-ink/70 via-ink/10 to-transparent'}`} />
                  <div className={`absolute inset-0 flex flex-col items-center justify-between py-8 transition-opacity duration-300 ${isActive ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
                    <div className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center text-white/70">{activity.icon}</div>
                    <span className="text-white/80 text-[12px] font-bold tracking-[0.2em] uppercase whitespace-nowrap" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>{activity.title}</span>
                    <span className="text-white/30 text-[10px] font-mono">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <div className={`absolute inset-0 p-8 flex flex-col justify-end transition-all duration-500 ${isActive ? 'opacity-100 translate-y-0 delay-150' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
                    <div className="w-11 h-11 rounded-full bg-red flex items-center justify-center text-white mb-5">{activity.icon}</div>
                    <span className="text-gold-light text-[11px] font-mono mb-2">{String(i + 1).padStart(2, '0')} / {String(ACTIVITIES.length).padStart(2, '0')}</span>
                    <h3 className="font-display font-normal text-white text-2xl leading-snug mb-3 max-w-xs">{activity.title}</h3>
                    <p className="text-white/65 text-sm leading-relaxed max-w-xs">{activity.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:hidden flex flex-col gap-3 animate-on-scroll">
            {ACTIVITIES.map((activity, i) => {
              const isActive = activeActivity === i;
              return (
                <div key={activity.title} className="rounded-sm overflow-hidden border border-stone-200 bg-white">
                  <button onClick={() => setActiveActivity(isActive ? -1 : i)} className="w-full flex items-center justify-between gap-4 p-5">
                    <div className="flex items-center gap-4">
                      <div className="w-9 h-9 rounded-full bg-red/10 flex items-center justify-center text-red flex-shrink-0">{activity.icon}</div>
                      <span className="text-ink font-display text-base text-left">{activity.title}</span>
                    </div>
                    <svg xmlns="http://www.w3.org/2000/svg" className={`w-4 h-4 text-stone-400 flex-shrink-0 transition-transform duration-300 ${isActive ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div className={`grid transition-all duration-500 ${isActive ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                    <div className="overflow-hidden">
                      <div className="relative h-52">
                        <Image src={activity.image} alt={activity.alt} fill className="object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                      </div>
                      <p className="text-stone-500 text-sm leading-relaxed p-5">{activity.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── FACILITIES — colour-coded editorial cards, not a bento grid ─────── */}
      <section id="facilities" className="py-24 md:py-32 bg-white section-wipe">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 animate-on-scroll">
            <span className="kicker text-blue border-blue/30 mb-4 !inline-flex !justify-center">{t.facilitiesLabel}</span>
            <h2 className="section-heading mb-4"><SplitText text={t.facilitiesHeading} delay={0} /></h2>
            <p className="text-stone-500 text-base leading-relaxed fade-blur-in">{t.facilitiesSub}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FACILITIES.map((facility, i) => (
              <div key={facility.title}
                className="group relative rounded-sm overflow-hidden animate-on-scroll"
                style={{ transitionDelay: `${i * 90}ms` }}>
                <div className="relative h-64">
                  <Image src={facility.image} alt={facility.alt} fill className="object-cover transition-transform duration-700 group-hover:scale-[1.06]" />
                  <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 40%, ${facility.accent}E6 100%)` }} />
                  <span className="absolute top-4 left-4 inline-flex items-center px-3 py-1.5 rounded-full text-white text-[10px] font-bold uppercase tracking-wider" style={{ backgroundColor: facility.accent }}>
                    {facility.badge}
                  </span>
                </div>
                <div className="p-6" style={{ backgroundColor: facility.accentPale }}>
                  <h3 className="font-display font-semibold text-ink text-xl mb-2">{facility.title}</h3>
                  <p className="text-stone-600 text-sm leading-relaxed">{facility.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-4 rounded-sm p-6 bg-cream border border-stone-100 animate-on-scroll">
            <div className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#6E122015' }}>
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>
            </div>
            <div>
              <div className="font-display font-semibold text-ink text-base">{t.safeSecure}</div>
              <div className="text-stone-500 text-sm">{t.safeSecureSub}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── LEADERSHIP — tiered org chart, colour-coded by tier ─────────────── */}
      <section id="leadership" className="py-24 md:py-32 bg-cream">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 animate-on-scroll">
            <span className="kicker text-blue border-blue/30 mb-4 !inline-flex !justify-center">{t.leadershipLabel}</span>
            <h2 className="section-heading mb-4"><SplitText text={t.leadershipHeading} delay={0} /></h2>
            <p className="text-stone-500 text-base leading-relaxed fade-blur-in">{t.leadershipSub}</p>
          </div>

          <div className="max-w-4xl mx-auto flex flex-col items-center gap-8">
            {LEADERSHIP_TIERS.map((tier, tIdx) => (
              <React.Fragment key={tIdx}>
                <div className={`flex flex-col sm:flex-row justify-center gap-4 w-full ${tier.length === 1 ? 'sm:justify-center' : ''}`}>
                  {tier.map((node) => (
                    <div key={node.role}
                      className="bg-white rounded-sm px-8 py-5 text-center shadow-card border-t-[3px] hover:-translate-y-1 transition-all duration-300 flex-1 sm:flex-none sm:min-w-[200px]"
                      style={{ borderTopColor: node.accent }}>
                      <div className="w-9 h-9 rounded-full flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: `${node.accent}18` }}>
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" style={{ color: node.accent }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                      </div>
                      <div className="font-display font-semibold text-ink text-sm">{node.role}</div>
                    </div>
                  ))}
                </div>
                {tIdx < LEADERSHIP_TIERS.length - 1 && <div className="w-px h-8 bg-stone-300" />}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS — light ground, colour-coded avatar chips ──────────── */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 animate-on-scroll">
            <div>
              <span className="kicker text-red border-red/30 mb-4">{t.testimonialsLabel}</span>
              <h2 className="section-heading max-w-md"><SplitText text={t.testimonialsHeading} delay={0} /></h2>
            </div>
            <div className="flex items-center gap-3 scale-in">
              <div className="flex -space-x-2">
                {TESTIMONIALS.map((t2, i) =>
                <div key={t2.initials} className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center text-[11px] font-bold text-white shadow-sm" style={{ backgroundColor: t2.color, zIndex: 4 - i }}>
                    {t2.initials}
                  </div>
                )}
              </div>
              <div>
                <div className="font-display font-bold text-ink text-sm">{t.familiesTrust}</div>
                <div className="text-stone-400 text-[11px]">{t.familiesTrustSub}</div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {TESTIMONIALS.map((testimonial, i) =>
            <div key={testimonial.name}
            className={`group relative overflow-hidden rounded-sm p-7 bg-cream border-l-[3px] hover:-translate-y-1 transition-all duration-500 animate-on-scroll ${i === 0 ? 'md:col-span-2' : ''}`}
            style={{ transitionDelay: `${i * 100}ms`, borderLeftColor: testimonial.color }}>
                <div className="flex items-start justify-end mb-5 relative z-10">
                  <div className="w-11 h-11 rounded-full flex items-center justify-center text-[12px] font-bold text-white flex-shrink-0" style={{ backgroundColor: testimonial.color }}>
                    {testimonial.initials}
                  </div>
                </div>
                <p className={`font-display italic text-ink/80 leading-relaxed mb-5 relative z-10 ${i === 0 ? 'text-lg md:text-xl' : 'text-base md:text-lg'}`}>&ldquo;{testimonial.quote}&rdquo;</p>
                <div className="relative z-10 pt-4 border-t border-stone-200">
                  <p className="font-display font-medium text-ink text-sm">{testimonial.name}</p>
                  <p className="text-stone-400 text-[12px] mt-0.5">{testimonial.role}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ─── CONTACT ─────────────────────────────────────────────────────────── */}
      <section id="contact" className="py-24 md:py-32 bg-cream section-wipe">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 animate-on-scroll">
            <span className="section-label block mb-4">{t.contactLabel}</span>
            <h2 className="section-heading mb-4"><SplitText text={t.contactHeading} delay={0} /></h2>
            <p className="text-stone-500 text-base leading-relaxed fade-blur-in">{t.contactSub}</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 max-w-5xl mx-auto">
            <div className="lg:col-span-2 slide-from-left">
              <div className="bg-ink rounded-3xl p-8 h-full flex flex-col">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-11 h-11 rounded-xl overflow-hidden ring-1 ring-red/40">
                    <Image src="/assets/images/8CFC282C-7C5C-4467-99B1-F12D8B76A0FB-1787692247172.jpg" alt="Frozen Mountain School logo" width={44} height={44} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="font-display font-extrabold text-white text-sm">Frozen Mountain</div>
                    <div className="text-blue-light text-[10px] tracking-widest uppercase font-medium">Nursery, Primary &amp; Secondary</div>
                  </div>
                </div>
                <div className="space-y-5 flex-grow stagger-children">
                  <div className="flex items-start gap-3.5">
                    <div className="w-8 h-8 rounded-lg bg-white/8 flex items-center justify-center text-red flex-shrink-0 mt-0.5">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    </div>
                    <div>
                      <p className="text-[10px] text-white/40 uppercase tracking-[0.15em] font-bold mb-0.5">{t.locationLabel}</p>
                      <p className="text-sm text-white/80 leading-relaxed">{t.locationValue}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <div className="w-8 h-8 rounded-lg bg-white/8 flex items-center justify-center text-red flex-shrink-0 mt-0.5">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                    </div>
                    <div>
                      <p className="text-[10px] text-white/40 uppercase tracking-[0.15em] font-bold mb-0.5">{t.phoneLabel2}</p>
                      <a href="tel:+255717437788" className="text-sm text-white/80 hover:text-red transition-colors block">+255 717 437 788</a>
                      <a href="tel:+255767539963" className="text-sm text-white/80 hover:text-red transition-colors block">+255 767 539 963</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <div className="w-8 h-8 rounded-lg bg-white/8 flex items-center justify-center text-red flex-shrink-0 mt-0.5">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    </div>
                    <div>
                      <p className="text-[10px] text-white/40 uppercase tracking-[0.15em] font-bold mb-0.5">{t.emailLabel2}</p>
                      <a href="mailto:frozenschools.mountain24@gmail.com" className="text-sm text-white/80 hover:text-red transition-colors break-all">frozenschools.mountain24@gmail.com</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <div className="w-8 h-8 rounded-lg bg-white/8 flex items-center justify-center text-blue-light flex-shrink-0 mt-0.5">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <div>
                      <p className="text-[10px] text-white/40 uppercase tracking-[0.15em] font-bold mb-0.5">{t.hoursLabel}</p>
                      <p className="text-sm text-white/80">{t.hoursValue}</p>
                    </div>
                  </div>
                </div>
                <div className="mt-8 pt-6 border-t border-white/8">
                  <p className="text-[10px] text-white/40 uppercase tracking-[0.15em] font-bold mb-3">{t.followLabel}</p>
                  <div className="flex gap-2">
                    <a href="https://wa.me/255717437788" target="_blank" rel="noopener noreferrer"
                    className="w-9 h-9 rounded-xl bg-[#25D366]/20 flex items-center justify-center hover:bg-[#25D366] hover:scale-110 transition-all duration-300 text-[#25D366] hover:text-white"
                    aria-label="WhatsApp">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                    </a>
                    <a href="https://www.instagram.com/frozen_mountainschooltz" target="_blank" rel="noopener noreferrer"
                    className="w-9 h-9 rounded-xl bg-white/8 flex items-center justify-center hover:bg-red hover:scale-110 transition-all duration-300 text-white/60 hover:text-white"
                    aria-label="Instagram @frozen_mountainschooltz">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
                    </a>
                  </div>
                  <p className="text-white/30 text-[11px] mt-2">@frozen_mountainschooltz</p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-3 slide-from-right flex flex-col gap-5">
              <div className="rounded-3xl overflow-hidden border border-blue/20 shadow-card" style={{ height: '220px' }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.5!2d39.17!3d-6.77!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x185c4b3b3b3b3b3b%3A0x0!2sKing%27anzi%20A%2C%20Kwembe%20Ward%2C%20Ubungo%20District%2C%20Dar%20es%20Salaam!5e0!3m2!1sen!2stz!4v1700000000000!5m2!1sen!2stz"
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Frozen Mountain School Location — King'anzi A, Kwembe Ward, Ubungo District, Dar es Salaam" />
              </div>
              {contactSubmitted ?
              <div className="bg-white rounded-3xl border border-stone-100 shadow-card p-10 text-center flex flex-col items-center justify-center flex-grow">
                  <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-5 scale-in visible">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <h3 className="font-display font-extrabold text-xl text-ink mb-2">{t.msgSentTitle}</h3>
                  <p className="text-stone-400 text-sm max-w-xs mx-auto mb-6">{t.msgSentSub}</p>
                  <button onClick={() => setContactSubmitted(false)} className="btn-dark">{t.sendAnother}</button>
                </div> :
              <form onSubmit={handleContactSubmit} className="bg-white rounded-3xl border border-stone-100 shadow-card p-8 space-y-5 flex-grow">
                  <h3 className="font-display font-extrabold text-lg text-ink mb-1">{t.sendMsgTitle}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-stone-500 mb-1.5 uppercase tracking-[0.1em]">{t.yourNameLabel}</label>
                      <input type="text" required placeholder="Full name" className="input-field" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-stone-500 mb-1.5 uppercase tracking-[0.1em]">{t.msgPhoneLabel}</label>
                      <input type="tel" placeholder="+255 7XX XXX XXX" className="input-field" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-bold text-stone-500 mb-1.5 uppercase tracking-[0.1em]">{t.msgEmailLabel}</label>
                      <input type="email" required placeholder="your@email.com" className="input-field" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-bold text-stone-500 mb-1.5 uppercase tracking-[0.1em]">{t.subjectLabel}</label>
                      <select required className="input-field">
                        <option value="">Select a subject</option>
                        {t.subjectOptions.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-bold text-stone-500 mb-1.5 uppercase tracking-[0.1em]">{t.messageLabel}</label>
                      <textarea required rows={4} placeholder={t.msgPlaceholder} className="input-field resize-none" />
                    </div>
                  </div>
                  <button type="submit" className="w-full bg-red text-white hover:bg-red-light rounded-2xl py-4 text-[14px] font-bold transition-all duration-300 hover:shadow-crimson-sm hover:-translate-y-0.5 active:scale-[0.99]">
                    {t.sendBtn}
                  </button>
                </form>
              }
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ──────────────────────────────────────────────────────────── */}
      <footer className="bg-ink text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
            <div className="lg:col-span-2 animate-on-scroll">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-xl overflow-hidden ring-1 ring-red/40 flex-shrink-0">
                  <Image src="/assets/images/8CFC282C-7C5C-4467-99B1-F12D8B76A0FB-1787692247172.jpg" alt="Frozen Mountain School logo" width={48} height={48} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="font-display font-extrabold text-base text-white leading-tight">Frozen Mountain</div>
                  <div className="text-[9px] text-red tracking-[0.2em] uppercase font-medium mt-0.5">Nursery, Primary &amp; Secondary School</div>
                </div>
              </div>
              <p className="text-white/40 text-sm leading-relaxed mb-5 max-w-sm">{t.footerTagline}</p>
              <p className="text-red-light text-[13px] font-display font-semibold italic">&ldquo;Where there is a Will, There is a Way&rdquo;</p>
            </div>
            <div className="animate-on-scroll" style={{ transitionDelay: '100ms' }}>
              <h4 className="font-display font-bold text-sm text-white mb-5 relative inline-block">
                {t.quickLinks}
                <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-red rounded-full" />
              </h4>
              <ul className="flex flex-col gap-2.5 mt-2">
                {NAV_ITEMS.map((item) =>
                <li key={item.href}>
                    <a href={item.href} onClick={(e) => {e.preventDefault();handleNavClick(item.href);}}
                  className="text-white/40 text-sm hover:text-red transition-colors duration-200 hover:translate-x-1 inline-block">
                      {navLabels[item.href] || item.label}
                    </a>
                  </li>
                )}
              </ul>
            </div>
            <div className="animate-on-scroll" style={{ transitionDelay: '200ms' }}>
              <h4 className="font-display font-bold text-sm text-white mb-5 relative inline-block">
                {t.footerContact}
                <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-blue rounded-full" />
              </h4>
              <ul className="flex flex-col gap-3.5 mt-2">
                <li className="flex items-start gap-2.5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-red shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  <span className="text-white/40 text-sm leading-relaxed">King&apos;anzi A, Kwembe, Ubungo, Dar es Salaam</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-red shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  <div>
                    <a href="tel:+255717437788" className="text-white/40 text-sm hover:text-red transition-colors block">+255 717 437 788</a>
                    <a href="tel:+255767539963" className="text-white/40 text-sm hover:text-red transition-colors block">+255 767 539 963</a>
                  </div>
                </li>
                <li className="flex items-center gap-2.5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-blue-light shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  <a href="mailto:frozenschools.mountain24@gmail.com" className="text-white/40 text-sm hover:text-blue-light transition-colors break-all">frozenschools.mountain24@gmail.com</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/8 pt-7 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/25 text-[12px]">{t.copyright}</p>
            <div className="flex gap-5 text-[12px] text-white/25">
              <a href="#" className="hover:text-red/80 transition-colors">{t.privacyPolicy}</a>
              <a href="#" className="hover:text-red/80 transition-colors">{t.termsOfUse}</a>
            </div>
          </div>
        </div>
      </footer>

      {/* ─── WhatsApp Float ───────────────────────────────────────────────────── */}
      <a href="https://wa.me/255717437788?text=Hello%20Frozen%20Mountain%20School%2C%20I%27d%20like%20to%20enquire%20about%20admissions."
      target="_blank" rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-30 w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#1ebd5d] hover:scale-110 transition-all duration-300 flex items-center justify-center"
      style={{ animation: 'pulseGlow 3s ease-in-out infinite' }}
      aria-label="Chat with us on WhatsApp">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </div>);
}