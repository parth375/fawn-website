export const doctor = {
    name: "Dr. Rahul Chauhan",

    qualifications: ["MBBS", "DCH"],

    registrations: [
    {
        council: "Medical Council of India",
        abbreviation: "MCI",
        number: "21463",
    },
    {
        council: "Uttar Pradesh Medical Council",
        abbreviation: "UPMC",
        number: "111080",
    },
],

    designation: "Pediatrician",

    specialties: [
        "Pediatrics",
        "Neonatology",
    ],

    experience: {
        years: 21,
        suffix: "+",
    },

    previousHospitals: [
        {
            name: "Manipal Hospital",
            location: "Ghaziabad",
        },
        {
            name: "Columbia Asia Hospital",
            location: "Ghaziabad",
        },
        {
            name: "Sarvodaya Hospital",
        },
        {
            name: "Narinder Mohan Hospital",
            location: "Ghaziabad",
            department: "Pediatrics",
        },
    ],
} as const;