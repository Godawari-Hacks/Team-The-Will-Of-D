export enum Language {
  ENGLISH = 'en',
  NEPALI = 'np'
}

export type Theme = 'light' | 'dark';

export interface Translations {
  nav: {
    home: string;
    about: string;
    contact: string;
    settings: string;
    language: string;
    theme: string;
    title: string;
    logoSubtitle: string;
  };
  hero: {
    tagline: string;
    subTagline: string;
    cta: string;
  };
  services: {
    bmi: string;
    telemedicine: string;
    ecommerce: string;
    healthPost: string;
  };
  bmi: {
    title: string;
    weight: string;
    height: string;
    age: string;
    calculate: string;
    result: string;
    underweight: string;
    normal: string;
    overweight: string;
    obese: string;
  };
  telemedicine: {
    title: string;
    startCall: string;
    endCall: string;
    patientDetails: string;
    name: string;
    age: string;
    symptoms: string;
    diagnosis: string;
    generatePrescription: string;
    prescriptionPreview: string;
    downloadPdf: string;
    downloadImage: string;
    scanImage: string;
    uploadReport: string;
    generating: string;
    scanning: string;
    cameraError: string;
    retryCamera: string;
    permissionDenied: string;
    connectDoctor: string;
    disconnectDoctor: string;
    doctorStatus: string;
    startRecording: string;
    stopRecording: string;
    downloadVideo: string;
    recordedSession: string;
    doctor: string;
    you: string;
  };
  ecommerce: {
    title: string;
    enterPrescription: string;
    placeholder: string;
    getLocation: string;
    detecting: string;
    locationFound: string;
    searchVendors: string;
    searching: string;
    resultsTitle: string;
    noResults: string;
    vendor: string;
    viewOnMap: string;
    stockStatus: string;
    inStock: string;
    checkAvailability: string;
    phone: string;
    address: string;
  };
  healthPost: {
    title: string;
    getLocation: string;
    detecting: string;
    locationFound: string;
    search: string;
    searching: string;
    resultsTitle: string;
    noResults: string;
    viewOnMap: string;
    emergency: string;
    phone: string;
  };
  chat: {
    placeholder: string;
    title: string;
  };
  common: {
    back: string;
    submit: string;
    loading: string;
  };
  footer: {
    newsletter: string;
    newsletterDesc: string;
    subscribe: string;
    email: string;
    platform: string;
    society: string;
    support: string;
    about: string;
    careers: string;
    press: string;
    community: string;
    help: string;
    contact: string;
    terms: string;
    privacy: string;
    rights: string;
    madeWith: string;
    inNepal: string;
  };
}