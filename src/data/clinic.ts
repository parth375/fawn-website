export const clinic = {
    name: "Fawn Newborn and Child Clinic",
    brandName: "Fawn",

    contact: {
        phone: "+91 8796881232",
        phoneLink: "tel:+918796881232",
    },

    address: {
        street: "FF-01, Shopping Plaza",
        locality: "Golflink Landcraft Society",
        landmark: "Near Manipal Hospital",
        area: "Pandav Nagar",
        city: "Ghaziabad",
        state: "Uttar Pradesh",
        country: "India",
    },

    timings: [
        {
            days: "Monday – Saturday",
            sessions: [
                {
                    start: "10:00 AM",
                    end: "1:00 PM",
                },
                {
                    start: "6:30 PM",
                    end: "8:30 PM",
                },
            ],
        },
        {
            days: "Sunday",
            sessions: [
                {
                    start: "10:30 AM",
                    end: "12:00 PM",
                },
            ],
        },
    ],
} as const;