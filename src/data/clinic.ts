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

    maps: {
        directionsUrl: "https://maps.app.goo.gl/XiS34mi63mJ2myK1A",

        embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.003298582838!2d77.47363770000001!3d28.6596199!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cf30037014965%3A0x655a91fa6476d00f!2sFawn%20newborn%20and%20child%20clinic!5e0!3m2!1sen!2sin!4v1796675794726!5m2!1sen!2sin",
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