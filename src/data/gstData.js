export const STAGES = [
  {
    id: 'order_placed',
    label: 'Order placed',
    description: 'Order confirmed and assigned to a dedicated CA/CS.',
  },
  {
    id: 'documents_uploaded',
    label: 'Documents uploaded',
    description: 'KYC and business address proofs submitted for review.',
  },
  {
    id: 'professional_verification',
    label: 'Professional verification',
    description: 'CA verifies document clarity, PAN-Aadhaar match, and jurisdiction.',
  },
  {
    id: 'application_submitted',
    label: 'Application submitted',
    description: 'Form GST REG-01 filed on the GST portal; ARN generated.',
  },
  {
    id: 'government_processing',
    label: 'Government processing',
    description: 'GST Officer reviews application (3–7 working days).',
  },
  {
    id: 'certificate_delivered',
    label: 'Certificate delivered',
    description: 'GSTIN allotted and Form GST REG-06 ready for download.',
  },
];

export const REQUIRED_DOCUMENTS = [
  {
    id: 'pan_card',
    name: 'PAN Card of Applicant / Business',
    description: 'Clear scan or photo of PAN card. Name must match Aadhaar.',
    accepted: 'PDF, JPG, PNG (Max 5 MB)',
    required: true,
  },
  {
    id: 'aadhaar_card',
    name: 'Aadhaar Card of Authorized Signatory',
    description: 'Front and back copy for e-KYC / OTP authentication.',
    accepted: 'PDF, JPG, PNG (Max 5 MB)',
    required: true,
  },
  {
    id: 'address_proof',
    name: 'Business Address Proof',
    description: 'Electricity bill / Property tax receipt + Rent Agreement & NOC (if rented).',
    accepted: 'PDF, JPG, PNG (Max 5 MB)',
    required: true,
  },
  {
    id: 'bank_proof',
    name: 'Bank Account Proof',
    description: 'Cancelled cheque, bank statement, or passbook first page.',
    accepted: 'PDF, JPG, PNG (Max 5 MB)',
    required: true,
  },
  {
    id: 'photo',
    name: 'Passport-size Photograph',
    description: 'Recent color photograph of proprietor / partners / directors.',
    accepted: 'JPG, PNG (Max 2 MB)',
    required: true,
  },
];

export const SERVICE_DETAILS = {
  price: 1499,
  originalPrice: 2499,
  govtFee: 0,
  estimatedDays: '7–10 working days',
  included: [
    'Dedicated Chartered Accountant (CA) review',
    'Complete Form GST REG-01 preparation & filing',
    'Aadhaar e-KYC & ARN tracking',
    'Clarification handling (REG-03) if raised by officer',
    'Digital GST Registration Certificate (Form GST REG-06)',
  ],
};

export const PROFESSIONALS = [
  {
    id: 'ca_ananya',
    name: 'CA Ananya Sharma',
    title: 'Fellow Chartered Accountant (FCA)',
    experience: '8+ years in GST & Indirect Tax',
    rating: '4.9',
    completedOrders: 1240,
    responseTime: 'Usually replies within 2 hours',
  },
];

export const INITIAL_APPLICATIONS = [
  {
    id: 'ES-GST-2026-1042',
    businessName: 'Keshav Tech Solutions',
    applicantName: 'Keshav Verma',
    email: 'keshav@techsolutions.in',
    phone: '+91 98765 43210',
    businessType: 'Proprietorship',
    state: 'Delhi',
    pan: 'ABCDE1234F',
    createdAt: '2026-12-06T10:30:00Z',
    estimatedCompletion: '2026-12-16',
    currentStageIndex: 2, // Professional verification
    arn: null,
    gstin: null,
    professionalId: 'ca_ananya',
    delayNotice: null,
    additionalInfoRequest: {
      id: 'req-1',
      title: 'Action Required: Re-upload Business Address Proof',
      message:
        'The uploaded electricity bill is older than 2 months. Please upload a utility bill from the last 60 days along with the signed NOC from the property owner.',
      resolved: false,
      createdAt: '2026-12-08T14:15:00Z',
    },
    documents: {
      pan_card: { status: 'verified', fileName: 'PAN_Keshav.pdf', uploadedAt: '2026-12-06T11:00:00Z' },
      aadhaar_card: { status: 'verified', fileName: 'Aadhaar_Keshav.pdf', uploadedAt: '2026-12-06T11:05:00Z' },
      address_proof: { status: 'rejected', fileName: 'Old_Electricity_Bill.jpg', uploadedAt: '2026-12-06T11:10:00Z', reason: 'Bill older than 60 days' },
      bank_proof: { status: 'verified', fileName: 'Cancelled_Cheque.png', uploadedAt: '2026-12-06T11:12:00Z' },
      photo: { status: 'verified', fileName: 'Passport_Photo.jpg', uploadedAt: '2026-12-06T11:15:00Z' },
    },
    messages: [
      {
        id: 'm1',
        sender: 'professional',
        senderName: 'CA Ananya Sharma',
        text: 'Hi Keshav, I have reviewed your initial documents. Your PAN, Aadhaar, and Bank proof look good! However, the electricity bill is older than 2 months. Please upload a recent bill so I can file Form GST REG-01.',
        timestamp: '2026-12-08T14:15:00Z',
      },
    ],
    notifications: [
      { id: 'n1', text: 'CA Ananya Sharma requested a recent Business Address Proof.', time: '2 days ago', type: 'warning' },
      { id: 'n2', text: 'PAN & Aadhaar verified successfully.', time: '3 days ago', type: 'success' },
      { id: 'n3', text: 'Order ES-GST-2026-1042 placed.', time: '4 days ago', type: 'info' },
    ],
  },
  {
    id: 'ES-GST-2026-1019',
    businessName: 'GreenLeaf Organics LLP',
    applicantName: 'Priya Nair',
    email: 'priya@greenleaforganics.in',
    phone: '+91 98111 22334',
    businessType: 'LLP',
    state: 'Karnataka',
    pan: 'AABFG5678K',
    createdAt: '2026-12-02T09:00:00Z',
    estimatedCompletion: '2026-12-12',
    currentStageIndex: 4, // Government processing
    arn: 'AA2912260458912',
    gstin: null,
    professionalId: 'ca_ananya',
    delayNotice: {
      title: 'Slight Government Processing Delay',
      message:
        'The Karnataka GST Ward officer has a higher-than-usual queue this week. Expected approval is shifted by 2 working days. No action is needed from your side.',
    },
    additionalInfoRequest: null,
    documents: {
      pan_card: { status: 'verified', fileName: 'LLP_PAN.pdf', uploadedAt: '2026-12-02T09:30:00Z' },
      aadhaar_card: { status: 'verified', fileName: 'Priya_Aadhaar.pdf', uploadedAt: '2026-12-02T09:32:00Z' },
      address_proof: { status: 'verified', fileName: 'Rent_Agreement_NOC.pdf', uploadedAt: '2026-12-02T09:35:00Z' },
      bank_proof: { status: 'verified', fileName: 'LLP_Bank_Statement.pdf', uploadedAt: '2026-12-02T09:38:00Z' },
      photo: { status: 'verified', fileName: 'Priya_Photo.jpg', uploadedAt: '2026-12-02T09:40:00Z' },
    },
    messages: [
      {
        id: 'm2',
        sender: 'professional',
        senderName: 'CA Ananya Sharma',
        text: 'Your Form GST REG-01 has been filed! ARN is AA2912260458912. It is currently with the GST Officer for final approval.',
        timestamp: '2026-12-05T16:20:00Z',
      },
    ],
    notifications: [
      { id: 'n4', text: 'Application is under Government processing (ARN: AA2912260458912).', time: '1 day ago', type: 'info' },
      { id: 'n5', text: 'Form GST REG-01 submitted to GSTN portal.', time: '5 days ago', type: 'success' },
    ],
  },
  {
    id: 'ES-GST-2026-0988',
    businessName: 'Studio Craft Design',
    applicantName: 'Rohan Mehta',
    email: 'rohan@studiocraft.co',
    phone: '+91 98222 33445',
    businessType: 'Proprietorship',
    state: 'Maharashtra',
    pan: 'BCPPM9012L',
    createdAt: '2026-11-24T12:00:00Z',
    estimatedCompletion: '2026-12-03',
    currentStageIndex: 5, // Certificate delivered
    arn: 'AA2711260112233',
    gstin: '27BCPPM9012L1Z5',
    professionalId: 'ca_ananya',
    delayNotice: null,
    additionalInfoRequest: null,
    documents: {
      pan_card: { status: 'verified', fileName: 'Rohan_PAN.pdf', uploadedAt: '2026-11-24T12:15:00Z' },
      aadhaar_card: { status: 'verified', fileName: 'Rohan_Aadhaar.pdf', uploadedAt: '2026-11-24T12:18:00Z' },
      address_proof: { status: 'verified', fileName: 'Office_Rent_Agreement.pdf', uploadedAt: '2026-11-24T12:20:00Z' },
      bank_proof: { status: 'verified', fileName: 'HDFC_Cheque.jpg', uploadedAt: '2026-11-24T12:22:00Z' },
      photo: { status: 'verified', fileName: 'Rohan_Photo.jpg', uploadedAt: '2026-11-24T12:25:00Z' },
    },
    messages: [
      {
        id: 'm3',
        sender: 'professional',
        senderName: 'CA Ananya Sharma',
        text: 'Congratulations Rohan! Your GSTIN 27BCPPM9012L1Z5 is active. You can download Form GST REG-06 directly from your dashboard.',
        timestamp: '2026-12-03T11:00:00Z',
      },
    ],
    notifications: [
      { id: 'n6', text: 'GST Registration Certificate (REG-06) delivered!', time: '7 days ago', type: 'success' },
    ],
  },
];

export const BUSINESS_METRICS = [
  {
    id: 'order_to_completion',
    title: 'Order-to-Completion Rate',
    value: '84.5%',
    target: '> 80%',
    formula: '(Completed GSTINs ÷ Total Paid Orders) × 100',
    whyItMatters:
      'Measures end-to-end funnel health. A drop-off here usually means customers are getting stuck uploading valid address proofs or abandoning after a REG-03 officer query.',
    weekData: [72, 78, 82, 84.5],
  },
  {
    id: 'avg_completion_time',
    title: 'Average Service Completion Time',
    value: '8.2 days',
    target: '< 9 days',
    formula: 'Sum(Certificate Delivered Date − Order Placed Date) ÷ Total Completed Orders',
    whyItMatters:
      'Directly drives customer satisfaction and word-of-mouth. Separating internal CA turnaround (< 24 hrs) from government processing time helps us optimize what we control.',
    weekData: [10.4, 9.5, 8.8, 8.2],
  },
  {
    id: 'support_requests_per_order',
    title: 'Customer Support Requests per Order',
    value: '0.42',
    target: '< 0.50',
    formula: 'Total Support Tickets / Calls ÷ Total Active Orders',
    whyItMatters:
      'The clearest indicator of tracking clarity. When customers see real-time status, clear document rejection reasons, and proactive delay notices, "Where is my order?" tickets drop.',
    weekData: [0.85, 0.68, 0.51, 0.42],
  },
];
