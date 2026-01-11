// Demo Data for MVP
const demoData = {
    patients: [
        {
            id: 1,
            mrn: 'MRN001',
            firstName: 'John',
            lastName: 'Smith',
            dob: '1985-03-15',
            medicareNo: '1234567890',
            hpiI: '8003610000000001',
            phone: '0412345678',
            email: 'john.smith@email.com',
            address: '123 Main St, Sydney NSW 2000',
            emergencyContact: 'Jane Smith - 0412345679',
            createdAt: '2024-01-15'
        },
        {
            id: 2,
            mrn: 'MRN002',
            firstName: 'Sarah',
            lastName: 'Johnson',
            dob: '1990-07-22',
            medicareNo: '2345678901',
            hpiI: '8003610000000002',
            phone: '0423456789',
            email: 'sarah.j@email.com',
            address: '456 George St, Melbourne VIC 3000',
            emergencyContact: 'Mike Johnson - 0423456790',
            createdAt: '2024-01-20'
        },
        {
            id: 3,
            mrn: 'MRN003',
            firstName: 'Michael',
            lastName: 'Brown',
            dob: '1978-11-08',
            medicareNo: '3456789012',
            hpiI: '8003610000000003',
            phone: '0434567890',
            email: 'm.brown@email.com',
            address: '789 Queen St, Brisbane QLD 4000',
            emergencyContact: 'Lisa Brown - 0434567891',
            createdAt: '2024-02-01'
        },
        {
            id: 4,
            mrn: 'MRN004',
            firstName: 'Emma',
            lastName: 'Wilson',
            dob: '1992-05-30',
            medicareNo: '4567890123',
            hpiI: '8003610000000004',
            phone: '0445678901',
            email: 'emma.w@email.com',
            address: '321 King St, Perth WA 6000',
            emergencyContact: 'David Wilson - 0445678902',
            createdAt: '2024-02-10'
        },
        {
            id: 5,
            mrn: 'MRN005',
            firstName: 'David',
            lastName: 'Lee',
            dob: '1988-09-12',
            medicareNo: '5678901234',
            hpiI: '8003610000000005',
            phone: '0456789012',
            email: 'd.lee@email.com',
            address: '654 Collins St, Adelaide SA 5000',
            emergencyContact: 'Anna Lee - 0456789013',
            createdAt: '2024-02-15'
        }
    ],
    
    appointments: [
        {
            id: 1,
            patientId: 1,
            date: new Date().toISOString().split('T')[0],
            time: '09:00',
            type: 'Consultation',
            duration: 30,
            status: 'scheduled',
            notes: 'Follow-up appointment'
        },
        {
            id: 2,
            patientId: 2,
            date: new Date().toISOString().split('T')[0],
            time: '10:30',
            type: 'Telehealth',
            duration: 45,
            status: 'scheduled',
            notes: 'Initial consultation'
        },
        {
            id: 3,
            patientId: 3,
            date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
            time: '14:00',
            type: 'Consultation',
            duration: 30,
            status: 'scheduled',
            notes: 'Routine check-up'
        },
        {
            id: 4,
            patientId: 4,
            date: new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0],
            time: '11:00',
            type: 'Telehealth',
            duration: 60,
            status: 'scheduled',
            notes: 'Specialist review'
        },
        {
            id: 5,
            patientId: 1,
            date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
            time: '15:00',
            type: 'Consultation',
            duration: 30,
            status: 'completed',
            notes: 'Completed visit'
        }
    ],
    
    clinicalNotes: [
        {
            id: 1,
            patientId: 1,
            date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
            type: 'Consultation Note',
            provider: 'Dr. Sarah Mitchell',
            content: 'Patient presents with mild hypertension. Blood pressure: 135/85. Prescribed medication and lifestyle modifications. Follow-up in 4 weeks.',
            chiefComplaint: 'Elevated blood pressure',
            diagnosis: 'Hypertension Stage 1',
            plan: 'Medication and lifestyle changes'
        },
        {
            id: 2,
            patientId: 2,
            date: new Date(Date.now() - 2 * 86400000).toISOString().split('T')[0],
            type: 'Progress Note',
            provider: 'Dr. Sarah Mitchell',
            content: 'Patient reports improvement in symptoms. Continuing current treatment plan.',
            chiefComplaint: 'Follow-up',
            diagnosis: 'Stable',
            plan: 'Continue current medications'
        },
        {
            id: 3,
            patientId: 3,
            date: new Date(Date.now() - 3 * 86400000).toISOString().split('T')[0],
            type: 'Consultation Note',
            provider: 'Dr. Sarah Mitchell',
            content: 'Annual health check completed. All vitals within normal range.',
            chiefComplaint: 'Annual check-up',
            diagnosis: 'Healthy',
            plan: 'Routine follow-up in 12 months'
        }
    ],
    
    prescriptions: [
        {
            id: 1,
            patientId: 1,
            date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
            medication: 'Lisinopril 10mg',
            dosage: '10mg once daily',
            quantity: 30,
            instructions: 'Take with food',
            prescriber: 'Dr. Sarah Mitchell',
            status: 'active',
            repeats: 5
        },
        {
            id: 2,
            patientId: 2,
            date: new Date(Date.now() - 2 * 86400000).toISOString().split('T')[0],
            medication: 'Paracetamol 500mg',
            dosage: '500mg as needed',
            quantity: 20,
            instructions: 'Take every 4-6 hours for pain',
            prescriber: 'Dr. Sarah Mitchell',
            status: 'active',
            repeats: 0
        },
        {
            id: 3,
            patientId: 3,
            date: new Date(Date.now() - 5 * 86400000).toISOString().split('T')[0],
            medication: 'Metformin 500mg',
            dosage: '500mg twice daily',
            quantity: 60,
            instructions: 'Take with meals',
            prescriber: 'Dr. Sarah Mitchell',
            status: 'active',
            repeats: 3
        }
    ],
    
    orders: {
        pathology: [
            {
                id: 1,
                patientId: 1,
                date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
                tests: ['Full Blood Count', 'Lipid Panel', 'Liver Function Tests'],
                status: 'completed',
                results: 'Available'
            },
            {
                id: 2,
                patientId: 2,
                date: new Date().toISOString().split('T')[0],
                tests: ['HbA1c', 'Fasting Glucose'],
                status: 'pending',
                results: 'Pending'
            },
            {
                id: 3,
                patientId: 3,
                date: new Date(Date.now() - 3 * 86400000).toISOString().split('T')[0],
                tests: ['Thyroid Function Tests', 'Vitamin D'],
                status: 'completed',
                results: 'Available'
            }
        ],
        radiology: [
            {
                id: 1,
                patientId: 1,
                date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
                studyType: 'Chest X-Ray',
                bodyPart: 'Chest',
                status: 'completed',
                results: 'Available'
            },
            {
                id: 2,
                patientId: 4,
                date: new Date().toISOString().split('T')[0],
                studyType: 'MRI Brain',
                bodyPart: 'Head',
                status: 'scheduled',
                results: 'Pending'
            },
            {
                id: 3,
                patientId: 3,
                date: new Date(Date.now() - 5 * 86400000).toISOString().split('T')[0],
                studyType: 'Ultrasound Abdomen',
                bodyPart: 'Abdomen',
                status: 'completed',
                results: 'Available'
            }
        ]
    },
    
    claims: [
        {
            id: 1,
            patientId: 1,
            date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
            service: 'Standard Consultation',
            itemNumber: '23',
            type: 'medicare',
            amount: 75.00,
            status: 'submitted',
            claimNumber: 'CLM001'
        },
        {
            id: 2,
            patientId: 2,
            date: new Date(Date.now() - 2 * 86400000).toISOString().split('T')[0],
            service: 'Telehealth Consultation',
            itemNumber: '91813',
            type: 'medicare',
            amount: 85.00,
            status: 'paid',
            claimNumber: 'CLM002'
        },
        {
            id: 3,
            patientId: 3,
            date: new Date(Date.now() - 3 * 86400000).toISOString().split('T')[0],
            service: 'Extended Consultation',
            itemNumber: '36',
            type: 'medicare',
            amount: 150.00,
            status: 'pending',
            claimNumber: 'CLM003'
        },
        {
            id: 4,
            patientId: 4,
            date: new Date(Date.now() - 4 * 86400000).toISOString().split('T')[0],
            service: 'Standard Consultation',
            itemNumber: '23',
            type: 'dva',
            amount: 75.00,
            status: 'submitted',
            claimNumber: 'CLM004'
        }
    ],
    
    messages: [
        {
            id: 1,
            threadId: 1,
            from: 'Dr. Sarah Mitchell',
            to: 'Pathology Lab',
            subject: 'Urgent Results Request',
            messages: [
                {
                    id: 1,
                    from: 'Dr. Sarah Mitchell',
                    timestamp: new Date(Date.now() - 3600000).toISOString(),
                    content: 'Could you please expedite the results for patient MRN001?'
                },
                {
                    id: 2,
                    from: 'Pathology Lab',
                    timestamp: new Date(Date.now() - 1800000).toISOString(),
                    content: 'Results have been processed and are now available in the system.'
                }
            ],
            lastMessage: new Date(Date.now() - 1800000).toISOString()
        },
        {
            id: 2,
            threadId: 2,
            from: 'Dr. Sarah Mitchell',
            to: 'Radiology Department',
            subject: 'MRI Scheduling',
            messages: [
                {
                    id: 1,
                    from: 'Dr. Sarah Mitchell',
                    timestamp: new Date(Date.now() - 7200000).toISOString(),
                    content: 'Patient MRN004 requires an urgent MRI brain scan.'
                },
                {
                    id: 2,
                    from: 'Radiology Department',
                    timestamp: new Date(Date.now() - 3600000).toISOString(),
                    content: 'We have scheduled the MRI for tomorrow at 2 PM. Patient has been notified.'
                }
            ],
            lastMessage: new Date(Date.now() - 3600000).toISOString()
        }
    ],
    
    telehealthSessions: [
        {
            id: 1,
            patientId: 2,
            date: new Date().toISOString().split('T')[0],
            time: '10:30',
            duration: 0,
            status: 'active',
            meetingLink: 'https://telehealth.example.com/meeting/abc123'
        },
        {
            id: 2,
            patientId: 4,
            date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
            time: '14:00',
            duration: 45,
            status: 'completed',
            meetingLink: null
        }
    ]
};

// Helper function to get patient by ID
function getPatientById(id) {
    return demoData.patients.find(p => p.id === id);
}

// Helper function to format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-AU', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
}

// Helper function to format time
function formatTime(timeString) {
    return timeString;
}

// Helper function to get next ID
function getNextId(array) {
    return array.length > 0 ? Math.max(...array.map(item => item.id)) + 1 : 1;
}
