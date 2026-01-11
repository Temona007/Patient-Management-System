// Main Application Logic
const app = {
    currentPage: 'dashboard',
    currentPatientId: null,
    currentThreadId: null,

    init() {
        this.setupEventListeners();
        this.loadDashboard();
        this.loadPatients();
        this.loadAppointments();
        this.loadClinicalNotes();
        this.loadPrescriptions();
        this.loadOrders();
        this.loadClaims();
        this.loadMessages();
        this.loadTelehealth();
    },

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = link.getAttribute('data-page');
                this.showPage(page);
            });
        });

        // Sidebar toggle
        const sidebarToggle = document.getElementById('sidebarToggle');
        if (sidebarToggle) {
            sidebarToggle.addEventListener('click', () => {
                document.getElementById('sidebar').classList.toggle('collapsed');
            });
        }

        // Patient search
        const patientSearch = document.getElementById('patientSearch');
        if (patientSearch) {
            patientSearch.addEventListener('input', (e) => {
                this.filterPatients(e.target.value);
            });
        }

        // Appointment filter
        const appointmentFilter = document.getElementById('appointmentFilter');
        if (appointmentFilter) {
            appointmentFilter.addEventListener('change', (e) => {
                this.filterAppointments(e.target.value);
            });
        }

        // Claims filters
        const claimTypeFilter = document.getElementById('claimTypeFilter');
        const claimStatusFilter = document.getElementById('claimStatusFilter');
        if (claimTypeFilter) {
            claimTypeFilter.addEventListener('change', () => this.loadClaims());
        }
        if (claimStatusFilter) {
            claimStatusFilter.addEventListener('change', () => this.loadClaims());
        }

        // Tab switching
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tab = e.target.getAttribute('data-tab');
                this.switchTab(tab);
            });
        });
    },

    showPage(page) {
        // Update navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector(`[data-page="${page}"]`)?.classList.add('active');

        // Show page
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        document.getElementById(page)?.classList.add('active');
        this.currentPage = page;

        // Load page-specific data
        switch(page) {
            case 'dashboard':
                this.loadDashboard();
                break;
            case 'patients':
                this.loadPatients();
                break;
            case 'appointments':
                this.loadAppointments();
                break;
            case 'telehealth':
                this.loadTelehealth();
                break;
            case 'clinical-notes':
                this.loadClinicalNotes();
                break;
            case 'prescriptions':
                this.loadPrescriptions();
                break;
            case 'orders':
                this.loadOrders();
                break;
            case 'claims':
                this.loadClaims();
                break;
            case 'messaging':
                this.loadMessages();
                break;
            case 'reports':
                this.loadReports();
                break;
        }
    },

    // Dashboard
    loadDashboard() {
        const totalPatients = demoData.patients.length;
        const today = new Date().toISOString().split('T')[0];
        const todayAppointments = demoData.appointments.filter(apt => 
            apt.date === today && apt.status === 'scheduled'
        ).length;
        const activeTelehealth = demoData.telehealthSessions.filter(s => 
            s.status === 'active'
        ).length;
        const pendingClaims = demoData.claims.filter(c => 
            c.status === 'pending'
        ).length;

        document.getElementById('totalPatients').textContent = totalPatients;
        document.getElementById('todayAppointments').textContent = todayAppointments;
        document.getElementById('telehealthSessions').textContent = activeTelehealth;
        document.getElementById('pendingClaims').textContent = pendingClaims;

        // Upcoming appointments
        const upcomingAppointments = demoData.appointments
            .filter(apt => apt.status === 'scheduled')
            .sort((a, b) => {
                const dateA = new Date(`${a.date}T${a.time}`);
                const dateB = new Date(`${b.date}T${b.time}`);
                return dateA - dateB;
            })
            .slice(0, 5);

        const appointmentsTable = document.getElementById('upcomingAppointmentsTable');
        if (appointmentsTable) {
            appointmentsTable.innerHTML = upcomingAppointments.map(apt => {
                const patient = getPatientById(apt.patientId);
                return `
                    <tr>
                        <td>${formatDate(apt.date)} ${apt.time}</td>
                        <td>${patient ? `${patient.firstName} ${patient.lastName}` : 'Unknown'}</td>
                        <td>${apt.type}</td>
                        <td><span class="badge badge-info">${apt.status}</span></td>
                        <td>
                            <button class="btn btn-secondary" onclick="app.viewAppointment(${apt.id})">
                                <i class="fas fa-eye"></i>
                            </button>
                        </td>
                    </tr>
                `;
            }).join('');
        }

        // Recent patients
        const recentPatients = [...demoData.patients]
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 5);

        const patientsTable = document.getElementById('recentPatientsTable');
        if (patientsTable) {
            patientsTable.innerHTML = recentPatients.map(patient => {
                return `
                    <tr>
                        <td>${patient.firstName} ${patient.lastName}</td>
                        <td>${patient.mrn}</td>
                        <td>${formatDate(patient.createdAt)}</td>
                        <td>
                            <button class="btn btn-secondary" onclick="app.viewPatient(${patient.id})">
                                <i class="fas fa-eye"></i>
                            </button>
                        </td>
                    </tr>
                `;
            }).join('');
        }
    },

    // Patients
    loadPatients() {
        const table = document.getElementById('patientsTable');
        if (!table) return;

        table.innerHTML = demoData.patients.map(patient => `
            <tr>
                <td>${patient.mrn}</td>
                <td>${patient.firstName} ${patient.lastName}</td>
                <td>${formatDate(patient.dob)}</td>
                <td>${patient.medicareNo}</td>
                <td>${patient.hpiI}</td>
                <td>${patient.phone}</td>
                <td>
                    <button class="btn btn-secondary" onclick="app.viewPatient(${patient.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn-primary" onclick="app.editPatient(${patient.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    },

    filterPatients(searchTerm) {
        const table = document.getElementById('patientsTable');
        if (!table) return;

        const filtered = demoData.patients.filter(patient => {
            const search = searchTerm.toLowerCase();
            return patient.firstName.toLowerCase().includes(search) ||
                   patient.lastName.toLowerCase().includes(search) ||
                   patient.mrn.toLowerCase().includes(search) ||
                   patient.medicareNo.includes(search);
        });

        table.innerHTML = filtered.map(patient => `
            <tr>
                <td>${patient.mrn}</td>
                <td>${patient.firstName} ${patient.lastName}</td>
                <td>${formatDate(patient.dob)}</td>
                <td>${patient.medicareNo}</td>
                <td>${patient.hpiI}</td>
                <td>${patient.phone}</td>
                <td>
                    <button class="btn btn-secondary" onclick="app.viewPatient(${patient.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn-primary" onclick="app.editPatient(${patient.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    },

    showAddPatientModal() {
        const modalBody = `
            <form id="addPatientForm" onsubmit="app.savePatient(event)">
                <div class="form-group">
                    <label>First Name *</label>
                    <input type="text" class="form-control" name="firstName" required>
                </div>
                <div class="form-group">
                    <label>Last Name *</label>
                    <input type="text" class="form-control" name="lastName" required>
                </div>
                <div class="form-group">
                    <label>Date of Birth *</label>
                    <input type="date" class="form-control" name="dob" required>
                </div>
                <div class="form-group">
                    <label>Medicare Number *</label>
                    <input type="text" class="form-control" name="medicareNo" required>
                </div>
                <div class="form-group">
                    <label>HPI-I</label>
                    <input type="text" class="form-control" name="hpiI" placeholder="Auto-generated">
                </div>
                <div class="form-group">
                    <label>Phone *</label>
                    <input type="tel" class="form-control" name="phone" required>
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" class="form-control" name="email">
                </div>
                <div class="form-group">
                    <label>Address</label>
                    <textarea class="form-control" name="address" rows="2"></textarea>
                </div>
                <div class="form-group">
                    <label>Emergency Contact</label>
                    <input type="text" class="form-control" name="emergencyContact">
                </div>
                <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1.5rem;">
                    <button type="button" class="btn btn-secondary" onclick="app.closeModal()">Cancel</button>
                    <button type="submit" class="btn btn-primary">Save Patient</button>
                </div>
            </form>
        `;
        this.showModal('Add New Patient', modalBody);
    },

    savePatient(event) {
        event.preventDefault();
        const formData = new FormData(event.target);
        const patient = {
            id: getNextId(demoData.patients),
            mrn: `MRN${String(getNextId(demoData.patients)).padStart(3, '0')}`,
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            dob: formData.get('dob'),
            medicareNo: formData.get('medicareNo'),
            hpiI: formData.get('hpiI') || `800361000000000${getNextId(demoData.patients)}`,
            phone: formData.get('phone'),
            email: formData.get('email'),
            address: formData.get('address'),
            emergencyContact: formData.get('emergencyContact'),
            createdAt: new Date().toISOString().split('T')[0]
        };
        demoData.patients.push(patient);
        this.closeModal();
        this.loadPatients();
        this.showNotification('Patient added successfully!', 'success');
    },

    viewPatient(id) {
        const patient = getPatientById(id);
        if (!patient) return;

        const modalBody = `
            <div class="patient-details">
                <h3>${patient.firstName} ${patient.lastName}</h3>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 1.5rem;">
                    <div><strong>MRN:</strong> ${patient.mrn}</div>
                    <div><strong>DOB:</strong> ${formatDate(patient.dob)}</div>
                    <div><strong>Medicare No:</strong> ${patient.medicareNo}</div>
                    <div><strong>HPI-I:</strong> ${patient.hpiI}</div>
                    <div><strong>Phone:</strong> ${patient.phone}</div>
                    <div><strong>Email:</strong> ${patient.email || 'N/A'}</div>
                    <div style="grid-column: 1 / -1;"><strong>Address:</strong> ${patient.address || 'N/A'}</div>
                    <div style="grid-column: 1 / -1;"><strong>Emergency Contact:</strong> ${patient.emergencyContact || 'N/A'}</div>
                </div>
                <div style="margin-top: 1.5rem; display: flex; gap: 1rem;">
                    <button class="btn btn-primary" onclick="app.editPatient(${patient.id})">Edit</button>
                    <button class="btn btn-secondary" onclick="app.closeModal()">Close</button>
                </div>
            </div>
        `;
        this.showModal('Patient Details', modalBody);
    },

    editPatient(id) {
        const patient = getPatientById(id);
        if (!patient) return;

        const modalBody = `
            <form id="editPatientForm" onsubmit="app.updatePatient(event, ${id})">
                <div class="form-group">
                    <label>First Name *</label>
                    <input type="text" class="form-control" name="firstName" value="${patient.firstName}" required>
                </div>
                <div class="form-group">
                    <label>Last Name *</label>
                    <input type="text" class="form-control" name="lastName" value="${patient.lastName}" required>
                </div>
                <div class="form-group">
                    <label>Date of Birth *</label>
                    <input type="date" class="form-control" name="dob" value="${patient.dob}" required>
                </div>
                <div class="form-group">
                    <label>Medicare Number *</label>
                    <input type="text" class="form-control" name="medicareNo" value="${patient.medicareNo}" required>
                </div>
                <div class="form-group">
                    <label>HPI-I</label>
                    <input type="text" class="form-control" name="hpiI" value="${patient.hpiI}">
                </div>
                <div class="form-group">
                    <label>Phone *</label>
                    <input type="tel" class="form-control" name="phone" value="${patient.phone}" required>
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" class="form-control" name="email" value="${patient.email || ''}">
                </div>
                <div class="form-group">
                    <label>Address</label>
                    <textarea class="form-control" name="address" rows="2">${patient.address || ''}</textarea>
                </div>
                <div class="form-group">
                    <label>Emergency Contact</label>
                    <input type="text" class="form-control" name="emergencyContact" value="${patient.emergencyContact || ''}">
                </div>
                <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1.5rem;">
                    <button type="button" class="btn btn-secondary" onclick="app.closeModal()">Cancel</button>
                    <button type="submit" class="btn btn-primary">Update Patient</button>
                </div>
            </form>
        `;
        this.showModal('Edit Patient', modalBody);
    },

    updatePatient(event, id) {
        event.preventDefault();
        const formData = new FormData(event.target);
        const patient = getPatientById(id);
        if (!patient) return;

        Object.assign(patient, {
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            dob: formData.get('dob'),
            medicareNo: formData.get('medicareNo'),
            hpiI: formData.get('hpiI'),
            phone: formData.get('phone'),
            email: formData.get('email'),
            address: formData.get('address'),
            emergencyContact: formData.get('emergencyContact')
        });

        this.closeModal();
        this.loadPatients();
        this.showNotification('Patient updated successfully!', 'success');
    },

    // Appointments
    loadAppointments() {
        const table = document.getElementById('appointmentsTable');
        if (!table) return;

        table.innerHTML = demoData.appointments.map(apt => {
            const patient = getPatientById(apt.patientId);
            const statusBadge = apt.status === 'scheduled' ? 'badge-info' : 
                               apt.status === 'completed' ? 'badge-success' : 'badge-warning';
            return `
                <tr>
                    <td>${formatDate(apt.date)} ${apt.time}</td>
                    <td>${patient ? `${patient.firstName} ${patient.lastName}` : 'Unknown'}</td>
                    <td>${apt.type}</td>
                    <td>${apt.duration} min</td>
                    <td><span class="badge ${statusBadge}">${apt.status}</span></td>
                    <td>
                        <button class="btn btn-secondary" onclick="app.viewAppointment(${apt.id})">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn btn-primary" onclick="app.editAppointment(${apt.id})">
                            <i class="fas fa-edit"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    },

    filterAppointments(filter) {
        const table = document.getElementById('appointmentsTable');
        if (!table) return;

        let filtered = [...demoData.appointments];
        const today = new Date().toISOString().split('T')[0];
        const weekStart = new Date();
        weekStart.setDate(weekStart.getDate() - weekStart.getDay());
        const monthStart = new Date();
        monthStart.setDate(1);

        if (filter === 'today') {
            filtered = filtered.filter(apt => apt.date === today);
        } else if (filter === 'week') {
            filtered = filtered.filter(apt => new Date(apt.date) >= weekStart);
        } else if (filter === 'month') {
            filtered = filtered.filter(apt => new Date(apt.date) >= monthStart);
        }

        table.innerHTML = filtered.map(apt => {
            const patient = getPatientById(apt.patientId);
            const statusBadge = apt.status === 'scheduled' ? 'badge-info' : 
                               apt.status === 'completed' ? 'badge-success' : 'badge-warning';
            return `
                <tr>
                    <td>${formatDate(apt.date)} ${apt.time}</td>
                    <td>${patient ? `${patient.firstName} ${patient.lastName}` : 'Unknown'}</td>
                    <td>${apt.type}</td>
                    <td>${apt.duration} min</td>
                    <td><span class="badge ${statusBadge}">${apt.status}</span></td>
                    <td>
                        <button class="btn btn-secondary" onclick="app.viewAppointment(${apt.id})">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn btn-primary" onclick="app.editAppointment(${apt.id})">
                            <i class="fas fa-edit"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    },

    showAddAppointmentModal() {
        const patientOptions = demoData.patients.map(p => 
            `<option value="${p.id}">${p.firstName} ${p.lastName} (${p.mrn})</option>`
        ).join('');

        const modalBody = `
            <form id="addAppointmentForm" onsubmit="app.saveAppointment(event)">
                <div class="form-group">
                    <label>Patient *</label>
                    <select class="form-control" name="patientId" required>
                        <option value="">Select Patient</option>
                        ${patientOptions}
                    </select>
                </div>
                <div class="form-group">
                    <label>Date *</label>
                    <input type="date" class="form-control" name="date" required>
                </div>
                <div class="form-group">
                    <label>Time *</label>
                    <input type="time" class="form-control" name="time" required>
                </div>
                <div class="form-group">
                    <label>Type *</label>
                    <select class="form-control" name="type" required>
                        <option value="Consultation">Consultation</option>
                        <option value="Telehealth">Telehealth</option>
                        <option value="Follow-up">Follow-up</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Duration (minutes) *</label>
                    <input type="number" class="form-control" name="duration" value="30" required>
                </div>
                <div class="form-group">
                    <label>Notes</label>
                    <textarea class="form-control" name="notes" rows="3"></textarea>
                </div>
                <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1.5rem;">
                    <button type="button" class="btn btn-secondary" onclick="app.closeModal()">Cancel</button>
                    <button type="submit" class="btn btn-primary">Save Appointment</button>
                </div>
            </form>
        `;
        this.showModal('New Appointment', modalBody);
    },

    saveAppointment(event) {
        event.preventDefault();
        const formData = new FormData(event.target);
        const appointment = {
            id: getNextId(demoData.appointments),
            patientId: parseInt(formData.get('patientId')),
            date: formData.get('date'),
            time: formData.get('time'),
            type: formData.get('type'),
            duration: parseInt(formData.get('duration')),
            status: 'scheduled',
            notes: formData.get('notes')
        };
        demoData.appointments.push(appointment);
        this.closeModal();
        this.loadAppointments();
        this.showNotification('Appointment created successfully!', 'success');
    },

    viewAppointment(id) {
        const apt = demoData.appointments.find(a => a.id === id);
        if (!apt) return;
        const patient = getPatientById(apt.patientId);

        const modalBody = `
            <div>
                <h3>Appointment Details</h3>
                <div style="margin-top: 1.5rem;">
                    <p><strong>Patient:</strong> ${patient ? `${patient.firstName} ${patient.lastName}` : 'Unknown'}</p>
                    <p><strong>Date:</strong> ${formatDate(apt.date)}</p>
                    <p><strong>Time:</strong> ${apt.time}</p>
                    <p><strong>Type:</strong> ${apt.type}</p>
                    <p><strong>Duration:</strong> ${apt.duration} minutes</p>
                    <p><strong>Status:</strong> ${apt.status}</p>
                    <p><strong>Notes:</strong> ${apt.notes || 'N/A'}</p>
                </div>
                <div style="margin-top: 1.5rem;">
                    <button class="btn btn-secondary" onclick="app.closeModal()">Close</button>
                </div>
            </div>
        `;
        this.showModal('Appointment Details', modalBody);
    },

    editAppointment(id) {
        const apt = demoData.appointments.find(a => a.id === id);
        if (!apt) return;

        const patientOptions = demoData.patients.map(p => 
            `<option value="${p.id}" ${p.id === apt.patientId ? 'selected' : ''}>${p.firstName} ${p.lastName} (${p.mrn})</option>`
        ).join('');

        const modalBody = `
            <form id="editAppointmentForm" onsubmit="app.updateAppointment(event, ${id})">
                <div class="form-group">
                    <label>Patient *</label>
                    <select class="form-control" name="patientId" required>
                        <option value="">Select Patient</option>
                        ${patientOptions}
                    </select>
                </div>
                <div class="form-group">
                    <label>Date *</label>
                    <input type="date" class="form-control" name="date" value="${apt.date}" required>
                </div>
                <div class="form-group">
                    <label>Time *</label>
                    <input type="time" class="form-control" name="time" value="${apt.time}" required>
                </div>
                <div class="form-group">
                    <label>Type *</label>
                    <select class="form-control" name="type" required>
                        <option value="Consultation" ${apt.type === 'Consultation' ? 'selected' : ''}>Consultation</option>
                        <option value="Telehealth" ${apt.type === 'Telehealth' ? 'selected' : ''}>Telehealth</option>
                        <option value="Follow-up" ${apt.type === 'Follow-up' ? 'selected' : ''}>Follow-up</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Duration (minutes) *</label>
                    <input type="number" class="form-control" name="duration" value="${apt.duration}" required>
                </div>
                <div class="form-group">
                    <label>Status</label>
                    <select class="form-control" name="status">
                        <option value="scheduled" ${apt.status === 'scheduled' ? 'selected' : ''}>Scheduled</option>
                        <option value="completed" ${apt.status === 'completed' ? 'selected' : ''}>Completed</option>
                        <option value="cancelled" ${apt.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Notes</label>
                    <textarea class="form-control" name="notes" rows="3">${apt.notes || ''}</textarea>
                </div>
                <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1.5rem;">
                    <button type="button" class="btn btn-secondary" onclick="app.closeModal()">Cancel</button>
                    <button type="submit" class="btn btn-primary">Update Appointment</button>
                </div>
            </form>
        `;
        this.showModal('Edit Appointment', modalBody);
    },

    updateAppointment(event, id) {
        event.preventDefault();
        const formData = new FormData(event.target);
        const apt = demoData.appointments.find(a => a.id === id);
        if (!apt) return;

        Object.assign(apt, {
            patientId: parseInt(formData.get('patientId')),
            date: formData.get('date'),
            time: formData.get('time'),
            type: formData.get('type'),
            duration: parseInt(formData.get('duration')),
            status: formData.get('status'),
            notes: formData.get('notes')
        });

        this.closeModal();
        this.loadAppointments();
        this.showNotification('Appointment updated successfully!', 'success');
    },

    showCalendarView() {
        this.showNotification('Calendar view coming soon!', 'info');
    },

    // Clinical Notes
    loadClinicalNotes() {
        const table = document.getElementById('clinicalNotesTable');
        if (!table) return;

        table.innerHTML = demoData.clinicalNotes.map(note => {
            const patient = getPatientById(note.patientId);
            return `
                <tr>
                    <td>${formatDate(note.date)}</td>
                    <td>${patient ? `${patient.firstName} ${patient.lastName}` : 'Unknown'}</td>
                    <td>${note.type}</td>
                    <td>${note.provider}</td>
                    <td>
                        <button class="btn btn-secondary" onclick="app.viewClinicalNote(${note.id})">
                            <i class="fas fa-eye"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    },

    showAddClinicalNoteModal() {
        const patientOptions = demoData.patients.map(p => 
            `<option value="${p.id}">${p.firstName} ${p.lastName} (${p.mrn})</option>`
        ).join('');

        const modalBody = `
            <form id="addClinicalNoteForm" onsubmit="app.saveClinicalNote(event)">
                <div class="form-group">
                    <label>Patient *</label>
                    <select class="form-control" name="patientId" required>
                        <option value="">Select Patient</option>
                        ${patientOptions}
                    </select>
                </div>
                <div class="form-group">
                    <label>Note Type *</label>
                    <select class="form-control" name="type" required>
                        <option value="Consultation Note">Consultation Note</option>
                        <option value="Progress Note">Progress Note</option>
                        <option value="Discharge Note">Discharge Note</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Chief Complaint</label>
                    <input type="text" class="form-control" name="chiefComplaint">
                </div>
                <div class="form-group">
                    <label>Diagnosis</label>
                    <input type="text" class="form-control" name="diagnosis">
                </div>
                <div class="form-group">
                    <label>Clinical Notes *</label>
                    <textarea class="form-control" name="content" rows="6" required></textarea>
                </div>
                <div class="form-group">
                    <label>Plan</label>
                    <textarea class="form-control" name="plan" rows="3"></textarea>
                </div>
                <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1.5rem;">
                    <button type="button" class="btn btn-secondary" onclick="app.closeModal()">Cancel</button>
                    <button type="submit" class="btn btn-primary">Save Note</button>
                </div>
            </form>
        `;
        this.showModal('New Clinical Note', modalBody);
    },

    saveClinicalNote(event) {
        event.preventDefault();
        const formData = new FormData(event.target);
        const note = {
            id: getNextId(demoData.clinicalNotes),
            patientId: parseInt(formData.get('patientId')),
            date: new Date().toISOString().split('T')[0],
            type: formData.get('type'),
            provider: 'Dr. Sarah Mitchell',
            content: formData.get('content'),
            chiefComplaint: formData.get('chiefComplaint'),
            diagnosis: formData.get('diagnosis'),
            plan: formData.get('plan')
        };
        demoData.clinicalNotes.push(note);
        this.closeModal();
        this.loadClinicalNotes();
        this.showNotification('Clinical note saved successfully!', 'success');
    },

    viewClinicalNote(id) {
        const note = demoData.clinicalNotes.find(n => n.id === id);
        if (!note) return;
        const patient = getPatientById(note.patientId);

        const modalBody = `
            <div>
                <h3>Clinical Note</h3>
                <div style="margin-top: 1.5rem;">
                    <p><strong>Patient:</strong> ${patient ? `${patient.firstName} ${patient.lastName}` : 'Unknown'}</p>
                    <p><strong>Date:</strong> ${formatDate(note.date)}</p>
                    <p><strong>Type:</strong> ${note.type}</p>
                    <p><strong>Provider:</strong> ${note.provider}</p>
                    <p><strong>Chief Complaint:</strong> ${note.chiefComplaint || 'N/A'}</p>
                    <p><strong>Diagnosis:</strong> ${note.diagnosis || 'N/A'}</p>
                    <div style="margin-top: 1rem;">
                        <strong>Notes:</strong>
                        <div style="background: var(--bg-tertiary); padding: 1rem; border-radius: 6px; margin-top: 0.5rem;">
                            ${note.content}
                        </div>
                    </div>
                    <div style="margin-top: 1rem;">
                        <strong>Plan:</strong>
                        <div style="background: var(--bg-tertiary); padding: 1rem; border-radius: 6px; margin-top: 0.5rem;">
                            ${note.plan || 'N/A'}
                        </div>
                    </div>
                </div>
                <div style="margin-top: 1.5rem;">
                    <button class="btn btn-secondary" onclick="app.closeModal()">Close</button>
                </div>
            </div>
        `;
        this.showModal('Clinical Note', modalBody);
    },

    // Prescriptions
    loadPrescriptions() {
        const table = document.getElementById('prescriptionsTable');
        if (!table) return;

        table.innerHTML = demoData.prescriptions.map(script => {
            const patient = getPatientById(script.patientId);
            const statusBadge = script.status === 'active' ? 'badge-success' : 'badge-warning';
            return `
                <tr>
                    <td>${formatDate(script.date)}</td>
                    <td>${patient ? `${patient.firstName} ${patient.lastName}` : 'Unknown'}</td>
                    <td>${script.medication}</td>
                    <td>${script.prescriber}</td>
                    <td><span class="badge ${statusBadge}">${script.status}</span></td>
                    <td>
                        <button class="btn btn-secondary" onclick="app.viewPrescription(${script.id})">
                            <i class="fas fa-eye"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    },

    showAddPrescriptionModal() {
        const patientOptions = demoData.patients.map(p => 
            `<option value="${p.id}">${p.firstName} ${p.lastName} (${p.mrn})</option>`
        ).join('');

        const modalBody = `
            <form id="addPrescriptionForm" onsubmit="app.savePrescription(event)">
                <div class="form-group">
                    <label>Patient *</label>
                    <select class="form-control" name="patientId" required>
                        <option value="">Select Patient</option>
                        ${patientOptions}
                    </select>
                </div>
                <div class="form-group">
                    <label>Medication *</label>
                    <input type="text" class="form-control" name="medication" required>
                </div>
                <div class="form-group">
                    <label>Dosage *</label>
                    <input type="text" class="form-control" name="dosage" required>
                </div>
                <div class="form-group">
                    <label>Quantity *</label>
                    <input type="number" class="form-control" name="quantity" required>
                </div>
                <div class="form-group">
                    <label>Instructions</label>
                    <textarea class="form-control" name="instructions" rows="3"></textarea>
                </div>
                <div class="form-group">
                    <label>Repeats</label>
                    <input type="number" class="form-control" name="repeats" value="0" min="0">
                </div>
                <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1.5rem;">
                    <button type="button" class="btn btn-secondary" onclick="app.closeModal()">Cancel</button>
                    <button type="submit" class="btn btn-primary">Issue Prescription</button>
                </div>
            </form>
        `;
        this.showModal('New e-Prescription', modalBody);
    },

    savePrescription(event) {
        event.preventDefault();
        const formData = new FormData(event.target);
        const prescription = {
            id: getNextId(demoData.prescriptions),
            patientId: parseInt(formData.get('patientId')),
            date: new Date().toISOString().split('T')[0],
            medication: formData.get('medication'),
            dosage: formData.get('dosage'),
            quantity: parseInt(formData.get('quantity')),
            instructions: formData.get('instructions'),
            prescriber: 'Dr. Sarah Mitchell',
            status: 'active',
            repeats: parseInt(formData.get('repeats'))
        };
        demoData.prescriptions.push(prescription);
        this.closeModal();
        this.loadPrescriptions();
        this.showNotification('Prescription issued successfully!', 'success');
    },

    viewPrescription(id) {
        const script = demoData.prescriptions.find(p => p.id === id);
        if (!script) return;
        const patient = getPatientById(script.patientId);

        const modalBody = `
            <div>
                <h3>Prescription Details</h3>
                <div style="margin-top: 1.5rem;">
                    <p><strong>Patient:</strong> ${patient ? `${patient.firstName} ${patient.lastName}` : 'Unknown'}</p>
                    <p><strong>Date:</strong> ${formatDate(script.date)}</p>
                    <p><strong>Medication:</strong> ${script.medication}</p>
                    <p><strong>Dosage:</strong> ${script.dosage}</p>
                    <p><strong>Quantity:</strong> ${script.quantity}</p>
                    <p><strong>Instructions:</strong> ${script.instructions || 'N/A'}</p>
                    <p><strong>Repeats:</strong> ${script.repeats}</p>
                    <p><strong>Prescriber:</strong> ${script.prescriber}</p>
                    <p><strong>Status:</strong> ${script.status}</p>
                </div>
                <div style="margin-top: 1.5rem;">
                    <button class="btn btn-secondary" onclick="app.closeModal()">Close</button>
                </div>
            </div>
        `;
        this.showModal('Prescription Details', modalBody);
    },

    // Orders
    loadOrders() {
        this.loadPathologyOrders();
        this.loadRadiologyOrders();
    },

    loadPathologyOrders() {
        const table = document.getElementById('pathologyOrdersTable');
        if (!table) return;

        table.innerHTML = demoData.orders.pathology.map(order => {
            const patient = getPatientById(order.patientId);
            const statusBadge = order.status === 'completed' ? 'badge-success' : 
                               order.status === 'pending' ? 'badge-warning' : 'badge-info';
            return `
                <tr>
                    <td>${formatDate(order.date)}</td>
                    <td>${patient ? `${patient.firstName} ${patient.lastName}` : 'Unknown'}</td>
                    <td>${order.tests.join(', ')}</td>
                    <td><span class="badge ${statusBadge}">${order.status}</span></td>
                    <td>
                        <button class="btn btn-secondary" onclick="app.viewPathologyOrder(${order.id})">
                            <i class="fas fa-eye"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    },

    loadRadiologyOrders() {
        const table = document.getElementById('radiologyOrdersTable');
        if (!table) return;

        table.innerHTML = demoData.orders.radiology.map(order => {
            const patient = getPatientById(order.patientId);
            const statusBadge = order.status === 'completed' ? 'badge-success' : 
                               order.status === 'pending' ? 'badge-warning' : 'badge-info';
            return `
                <tr>
                    <td>${formatDate(order.date)}</td>
                    <td>${patient ? `${patient.firstName} ${patient.lastName}` : 'Unknown'}</td>
                    <td>${order.studyType}</td>
                    <td><span class="badge ${statusBadge}">${order.status}</span></td>
                    <td>
                        <button class="btn btn-secondary" onclick="app.viewRadiologyOrder(${order.id})">
                            <i class="fas fa-eye"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    },

    switchTab(tab) {
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
        
        document.querySelector(`[data-tab="${tab}"]`)?.classList.add('active');
        document.getElementById(`${tab}Tab`)?.classList.add('active');
    },

    showAddOrderModal() {
        const activeTab = document.querySelector('.tab-btn.active')?.getAttribute('data-tab') || 'pathology';
        const patientOptions = demoData.patients.map(p => 
            `<option value="${p.id}">${p.firstName} ${p.lastName} (${p.mrn})</option>`
        ).join('');

        if (activeTab === 'pathology') {
            const modalBody = `
                <form id="addPathologyOrderForm" onsubmit="app.savePathologyOrder(event)">
                    <div class="form-group">
                        <label>Patient *</label>
                        <select class="form-control" name="patientId" required>
                            <option value="">Select Patient</option>
                            ${patientOptions}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Tests *</label>
                        <textarea class="form-control" name="tests" rows="4" placeholder="Enter test names, one per line" required></textarea>
                    </div>
                    <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1.5rem;">
                        <button type="button" class="btn btn-secondary" onclick="app.closeModal()">Cancel</button>
                        <button type="submit" class="btn btn-primary">Create Order</button>
                    </div>
                </form>
            `;
            this.showModal('New Pathology Order', modalBody);
        } else {
            const modalBody = `
                <form id="addRadiologyOrderForm" onsubmit="app.saveRadiologyOrder(event)">
                    <div class="form-group">
                        <label>Patient *</label>
                        <select class="form-control" name="patientId" required>
                            <option value="">Select Patient</option>
                            ${patientOptions}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Study Type *</label>
                        <input type="text" class="form-control" name="studyType" required>
                    </div>
                    <div class="form-group">
                        <label>Body Part *</label>
                        <input type="text" class="form-control" name="bodyPart" required>
                    </div>
                    <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1.5rem;">
                        <button type="button" class="btn btn-secondary" onclick="app.closeModal()">Cancel</button>
                        <button type="submit" class="btn btn-primary">Create Order</button>
                    </div>
                </form>
            `;
            this.showModal('New Radiology Order', modalBody);
        }
    },

    savePathologyOrder(event) {
        event.preventDefault();
        const formData = new FormData(event.target);
        const tests = formData.get('tests').split('\n').filter(t => t.trim());
        const order = {
            id: getNextId(demoData.orders.pathology),
            patientId: parseInt(formData.get('patientId')),
            date: new Date().toISOString().split('T')[0],
            tests: tests,
            status: 'pending',
            results: 'Pending'
        };
        demoData.orders.pathology.push(order);
        this.closeModal();
        this.loadPathologyOrders();
        this.showNotification('Pathology order created successfully!', 'success');
    },

    saveRadiologyOrder(event) {
        event.preventDefault();
        const formData = new FormData(event.target);
        const order = {
            id: getNextId(demoData.orders.radiology),
            patientId: parseInt(formData.get('patientId')),
            date: new Date().toISOString().split('T')[0],
            studyType: formData.get('studyType'),
            bodyPart: formData.get('bodyPart'),
            status: 'pending',
            results: 'Pending'
        };
        demoData.orders.radiology.push(order);
        this.closeModal();
        this.loadRadiologyOrders();
        this.showNotification('Radiology order created successfully!', 'success');
    },

    viewPathologyOrder(id) {
        const order = demoData.orders.pathology.find(o => o.id === id);
        if (!order) return;
        const patient = getPatientById(order.patientId);

        const modalBody = `
            <div>
                <h3>Pathology Order</h3>
                <div style="margin-top: 1.5rem;">
                    <p><strong>Patient:</strong> ${patient ? `${patient.firstName} ${patient.lastName}` : 'Unknown'}</p>
                    <p><strong>Date:</strong> ${formatDate(order.date)}</p>
                    <p><strong>Tests:</strong> ${order.tests.join(', ')}</p>
                    <p><strong>Status:</strong> ${order.status}</p>
                    <p><strong>Results:</strong> ${order.results}</p>
                </div>
                <div style="margin-top: 1.5rem;">
                    <button class="btn btn-secondary" onclick="app.closeModal()">Close</button>
                </div>
            </div>
        `;
        this.showModal('Pathology Order', modalBody);
    },

    viewRadiologyOrder(id) {
        const order = demoData.orders.radiology.find(o => o.id === id);
        if (!order) return;
        const patient = getPatientById(order.patientId);

        const modalBody = `
            <div>
                <h3>Radiology Order</h3>
                <div style="margin-top: 1.5rem;">
                    <p><strong>Patient:</strong> ${patient ? `${patient.firstName} ${patient.lastName}` : 'Unknown'}</p>
                    <p><strong>Date:</strong> ${formatDate(order.date)}</p>
                    <p><strong>Study Type:</strong> ${order.studyType}</p>
                    <p><strong>Body Part:</strong> ${order.bodyPart}</p>
                    <p><strong>Status:</strong> ${order.status}</p>
                    <p><strong>Results:</strong> ${order.results}</p>
                </div>
                <div style="margin-top: 1.5rem;">
                    <button class="btn btn-secondary" onclick="app.closeModal()">Close</button>
                </div>
            </div>
        `;
        this.showModal('Radiology Order', modalBody);
    },

    // Claims
    loadClaims() {
        const table = document.getElementById('claimsTable');
        if (!table) return;

        const typeFilter = document.getElementById('claimTypeFilter')?.value || 'all';
        const statusFilter = document.getElementById('claimStatusFilter')?.value || 'all';

        let filtered = [...demoData.claims];
        if (typeFilter !== 'all') {
            filtered = filtered.filter(c => c.type === typeFilter);
        }
        if (statusFilter !== 'all') {
            filtered = filtered.filter(c => c.status === statusFilter);
        }

        table.innerHTML = filtered.map(claim => {
            const patient = getPatientById(claim.patientId);
            const statusBadge = claim.status === 'paid' ? 'badge-success' : 
                               claim.status === 'submitted' ? 'badge-info' : 
                               claim.status === 'pending' ? 'badge-warning' : 'badge-danger';
            return `
                <tr>
                    <td>${formatDate(claim.date)}</td>
                    <td>${patient ? `${patient.firstName} ${patient.lastName}` : 'Unknown'}</td>
                    <td>${claim.service}</td>
                    <td>${claim.itemNumber}</td>
                    <td>${claim.type.toUpperCase()}</td>
                    <td>$${claim.amount.toFixed(2)}</td>
                    <td><span class="badge ${statusBadge}">${claim.status}</span></td>
                    <td>
                        <button class="btn btn-secondary" onclick="app.viewClaim(${claim.id})">
                            <i class="fas fa-eye"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    },

    showAddClaimModal() {
        const patientOptions = demoData.patients.map(p => 
            `<option value="${p.id}">${p.firstName} ${p.lastName} (${p.mrn})</option>`
        ).join('');

        const modalBody = `
            <form id="addClaimForm" onsubmit="app.saveClaim(event)">
                <div class="form-group">
                    <label>Patient *</label>
                    <select class="form-control" name="patientId" required>
                        <option value="">Select Patient</option>
                        ${patientOptions}
                    </select>
                </div>
                <div class="form-group">
                    <label>Service *</label>
                    <input type="text" class="form-control" name="service" required>
                </div>
                <div class="form-group">
                    <label>Item Number *</label>
                    <input type="text" class="form-control" name="itemNumber" required>
                </div>
                <div class="form-group">
                    <label>Claim Type *</label>
                    <select class="form-control" name="type" required>
                        <option value="medicare">Medicare</option>
                        <option value="dva">DVA</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Amount ($) *</label>
                    <input type="number" step="0.01" class="form-control" name="amount" required>
                </div>
                <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1.5rem;">
                    <button type="button" class="btn btn-secondary" onclick="app.closeModal()">Cancel</button>
                    <button type="submit" class="btn btn-primary">Submit Claim</button>
                </div>
            </form>
        `;
        this.showModal('New Claim', modalBody);
    },

    saveClaim(event) {
        event.preventDefault();
        const formData = new FormData(event.target);
        const claim = {
            id: getNextId(demoData.claims),
            patientId: parseInt(formData.get('patientId')),
            date: new Date().toISOString().split('T')[0],
            service: formData.get('service'),
            itemNumber: formData.get('itemNumber'),
            type: formData.get('type'),
            amount: parseFloat(formData.get('amount')),
            status: 'pending',
            claimNumber: `CLM${String(getNextId(demoData.claims)).padStart(3, '0')}`
        };
        demoData.claims.push(claim);
        this.closeModal();
        this.loadClaims();
        this.showNotification('Claim submitted successfully!', 'success');
    },

    viewClaim(id) {
        const claim = demoData.claims.find(c => c.id === id);
        if (!claim) return;
        const patient = getPatientById(claim.patientId);

        const modalBody = `
            <div>
                <h3>Claim Details</h3>
                <div style="margin-top: 1.5rem;">
                    <p><strong>Claim Number:</strong> ${claim.claimNumber}</p>
                    <p><strong>Patient:</strong> ${patient ? `${patient.firstName} ${patient.lastName}` : 'Unknown'}</p>
                    <p><strong>Date:</strong> ${formatDate(claim.date)}</p>
                    <p><strong>Service:</strong> ${claim.service}</p>
                    <p><strong>Item Number:</strong> ${claim.itemNumber}</p>
                    <p><strong>Type:</strong> ${claim.type.toUpperCase()}</p>
                    <p><strong>Amount:</strong> $${claim.amount.toFixed(2)}</p>
                    <p><strong>Status:</strong> ${claim.status}</p>
                </div>
                <div style="margin-top: 1.5rem;">
                    <button class="btn btn-secondary" onclick="app.closeModal()">Close</button>
                </div>
            </div>
        `;
        this.showModal('Claim Details', modalBody);
    },

    // Messaging
    loadMessages() {
        const threadsList = document.getElementById('messageThreadsList');
        if (!threadsList) return;

        threadsList.innerHTML = demoData.messages.map(thread => `
            <div class="thread-item" onclick="app.openThread(${thread.threadId})">
                <div style="font-weight: 600;">${thread.to}</div>
                <div style="font-size: 0.875rem; color: var(--text-secondary); margin-top: 0.25rem;">
                    ${thread.subject}
                </div>
                <div style="font-size: 0.75rem; color: var(--text-secondary); margin-top: 0.5rem;">
                    ${formatDate(thread.lastMessage)}
                </div>
            </div>
        `).join('');
    },

    openThread(threadId) {
        const thread = demoData.messages.find(t => t.threadId === threadId);
        if (!thread) return;

        this.currentThreadId = threadId;
        document.querySelectorAll('.thread-item').forEach(item => item.classList.remove('active'));
        event.target.closest('.thread-item')?.classList.add('active');

        document.getElementById('messageViewPlaceholder').style.display = 'none';
        const messageView = document.getElementById('messageView');
        messageView.style.display = 'flex';
        messageView.style.flexDirection = 'column';

        document.getElementById('messageThreadTitle').textContent = thread.to;

        const messagesList = document.getElementById('messagesList');
        messagesList.innerHTML = thread.messages.map(msg => {
            const isSent = msg.from === 'Dr. Sarah Mitchell';
            return `
                <div class="message ${isSent ? 'sent' : 'received'}">
                    <div style="font-weight: 600; margin-bottom: 0.5rem;">${msg.from}</div>
                    <div>${msg.content}</div>
                    <div style="font-size: 0.75rem; margin-top: 0.5rem; opacity: 0.8;">
                        ${new Date(msg.timestamp).toLocaleString('en-AU')}
                    </div>
                </div>
            `;
        }).join('');

        messagesList.scrollTop = messagesList.scrollHeight;
    },

    sendMessage() {
        const input = document.getElementById('messageInput');
        const content = input.value.trim();
        if (!content || !this.currentThreadId) return;

        const thread = demoData.messages.find(t => t.threadId === this.currentThreadId);
        if (!thread) return;

        const message = {
            id: getNextId(thread.messages),
            from: 'Dr. Sarah Mitchell',
            timestamp: new Date().toISOString(),
            content: content
        };

        thread.messages.push(message);
        thread.lastMessage = new Date().toISOString();

        input.value = '';
        this.openThread(this.currentThreadId);
        this.loadMessages();
    },

    // Telehealth
    loadTelehealth() {
        const activeSessions = demoData.telehealthSessions.filter(s => s.status === 'active');
        const activeContainer = document.getElementById('activeTelehealthSessions');
        if (activeContainer) {
            if (activeSessions.length === 0) {
                activeContainer.innerHTML = '<p style="color: var(--text-secondary);">No active sessions</p>';
            } else {
                activeContainer.innerHTML = activeSessions.map(session => {
                    const patient = getPatientById(session.patientId);
                    return `
                        <div class="session-card">
                            <h4>${patient ? `${patient.firstName} ${patient.lastName}` : 'Unknown'}</h4>
                            <p><strong>Time:</strong> ${session.time}</p>
                            <p><strong>Meeting Link:</strong> <a href="${session.meetingLink}" target="_blank">Join Session</a></p>
                            <button class="btn btn-primary" onclick="app.endTelehealthSession(${session.id})" style="margin-top: 1rem;">
                                End Session
                            </button>
                        </div>
                    `;
                }).join('');
            }
        }

        const historyTable = document.getElementById('telehealthHistoryTable');
        if (historyTable) {
            const history = demoData.telehealthSessions.filter(s => s.status === 'completed');
            historyTable.innerHTML = history.map(session => {
                const patient = getPatientById(session.patientId);
                return `
                    <tr>
                        <td>${formatDate(session.date)} ${session.time}</td>
                        <td>${patient ? `${patient.firstName} ${patient.lastName}` : 'Unknown'}</td>
                        <td>${session.duration} min</td>
                        <td><span class="badge badge-success">Completed</span></td>
                        <td>
                            <button class="btn btn-secondary" onclick="app.viewTelehealthSession(${session.id})">
                                <i class="fas fa-eye"></i>
                            </button>
                        </td>
                    </tr>
                `;
            }).join('');
        }
    },

    startTelehealthSession() {
        const patientOptions = demoData.patients.map(p => 
            `<option value="${p.id}">${p.firstName} ${p.lastName} (${p.mrn})</option>`
        ).join('');

        const modalBody = `
            <form id="startTelehealthForm" onsubmit="app.createTelehealthSession(event)">
                <div class="form-group">
                    <label>Patient *</label>
                    <select class="form-control" name="patientId" required>
                        <option value="">Select Patient</option>
                        ${patientOptions}
                    </select>
                </div>
                <div class="form-group">
                    <label>Date *</label>
                    <input type="date" class="form-control" name="date" value="${new Date().toISOString().split('T')[0]}" required>
                </div>
                <div class="form-group">
                    <label>Time *</label>
                    <input type="time" class="form-control" name="time" required>
                </div>
                <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1.5rem;">
                    <button type="button" class="btn btn-secondary" onclick="app.closeModal()">Cancel</button>
                    <button type="submit" class="btn btn-primary">Start Session</button>
                </div>
            </form>
        `;
        this.showModal('Start Telehealth Session', modalBody);
    },

    createTelehealthSession(event) {
        event.preventDefault();
        const formData = new FormData(event.target);
        const session = {
            id: getNextId(demoData.telehealthSessions),
            patientId: parseInt(formData.get('patientId')),
            date: formData.get('date'),
            time: formData.get('time'),
            duration: 0,
            status: 'active',
            meetingLink: `https://telehealth.example.com/meeting/${Math.random().toString(36).substr(2, 9)}`
        };
        demoData.telehealthSessions.push(session);
        this.closeModal();
        this.loadTelehealth();
        this.showNotification('Telehealth session started!', 'success');
    },

    endTelehealthSession(id) {
        const session = demoData.telehealthSessions.find(s => s.id === id);
        if (session) {
            session.status = 'completed';
            session.duration = Math.floor(Math.random() * 60) + 15; // Random duration 15-75 min
            this.loadTelehealth();
            this.showNotification('Telehealth session ended!', 'success');
        }
    },

    viewTelehealthSession(id) {
        const session = demoData.telehealthSessions.find(s => s.id === id);
        if (!session) return;
        const patient = getPatientById(session.patientId);

        const modalBody = `
            <div>
                <h3>Telehealth Session</h3>
                <div style="margin-top: 1.5rem;">
                    <p><strong>Patient:</strong> ${patient ? `${patient.firstName} ${patient.lastName}` : 'Unknown'}</p>
                    <p><strong>Date:</strong> ${formatDate(session.date)}</p>
                    <p><strong>Time:</strong> ${session.time}</p>
                    <p><strong>Duration:</strong> ${session.duration} minutes</p>
                    <p><strong>Status:</strong> ${session.status}</p>
                </div>
                <div style="margin-top: 1.5rem;">
                    <button class="btn btn-secondary" onclick="app.closeModal()">Close</button>
                </div>
            </div>
        `;
        this.showModal('Telehealth Session', modalBody);
    },

    // Reports
    loadReports() {
        // Placeholder for reports - in a real app, this would generate charts
        this.showNotification('Reports loaded. Charts would be displayed here.', 'info');
    },

    generateReport(type) {
        this.showNotification(`${type} report generation coming soon!`, 'info');
    },

    exportData() {
        const dataStr = JSON.stringify(demoData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `patient-data-export-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        URL.revokeObjectURL(url);
        this.showNotification('Data exported successfully!', 'success');
    },

    // Modal Management
    showModal(title, body) {
        document.getElementById('modalTitle').textContent = title;
        document.getElementById('modalBody').innerHTML = body;
        document.getElementById('modalOverlay').classList.add('active');
    },

    closeModal() {
        document.getElementById('modalOverlay').classList.remove('active');
    },

    // Notifications
    showNotification(message, type = 'info') {
        // Simple notification - in production, use a proper notification library
        alert(message);
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
