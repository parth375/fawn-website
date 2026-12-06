export const doctor = {
    name: "Dr. Rahul Chauhan",

    qualifications: ["MBBS", "DCH"],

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