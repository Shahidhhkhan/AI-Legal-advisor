
export type Lawyer = {
    id: number;
    phone: string;
    email: string;
    latitude: number;
    longitude: number;
};

// Name, specialization, address, city, and state are now in the locale files.
export const lawyers: Omit<Lawyer, 'name' | 'specialization' | 'address' | 'city' | 'state'>[] = [
    {
        id: 1,
        phone: "+91-9876543210",
        email: "priya.sharma.law@gov.in",
        latitude: 14.4750,
        longitude: 75.9250
    },
    {
        id: 2,
        phone: "+91-9876543211",
        email: "rajesh.kumar.law@gov.in",
        latitude: 28.6667,
        longitude: 77.2167
    },
    {
        id: 3,
        phone: "+91-9876543212",
        email: "anjali.singh.law@gov.in",
        latitude: 12.9716,
        longitude: 77.5946
    },
    {
        id: 4,
        phone: "+91-9876543213",
        email: "vikram.reddy.law@gov.in",
        latitude: 17.3850,
        longitude: 78.4867
    },
    {
        id: 5,
        phone: "+91-9876543214",
        email: "sneha.iyer.law@gov.in",
        latitude: 13.0827,
        longitude: 80.2707
    },
    {
        id: 6,
        phone: "+91-9876543215",
        email: "amit.desai.law@gov.in",
        latitude: 23.0225,
        longitude: 72.5714
    },
    {
        id: 7,
        phone: "+91-9876543216",
        email: "neha.banerjee.law@gov.in",
        latitude: 22.5726,
        longitude: 88.3639
    },
    {
        id: 8,
        phone: "+91-9876543217",
        email: "sumit.patil.law@gov.in",
        latitude: 18.5204,
        longitude: 73.8567
    },
    {
        id: 9,
        phone: "+91-9876543218",
        email: "meera.gupta.law@gov.in",
        latitude: 28.6520,
        longitude: 77.2980
    },
    {
        id: 10,
        phone: "+91-9876543219",
        email: "arun.kumar.law@gov.in",
        latitude: 12.9721,
        longitude: 77.6086
    },
    {
        id: 11,
        phone: "+91-9876543220",
        email: "prakash.gowda.law@gov.in",
        latitude: 14.4644,
        longitude: 75.9218
    }
];
