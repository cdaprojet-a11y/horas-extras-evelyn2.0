class HoursTracker {
    constructor() {
        this.records = this.loadRecords();
        this.initializeEventListeners();
        this.setDefaultDate();
        this.renderRecords();
        this.updateSummary();
        this.populateMonthFilter();
    }

    initializeEventListeners() {
        // Form submission
        document.getElementById('hoursForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addRecord();
        });

        // Edit form submission
        document.getElementById('editForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.updateRecord();
        });

        // Modal controls
        document.querySelector('.close').addEventListener('click', () => {
            this.closeModal();
        });

        document.getElementById('cancelEdit').addEventListener('click', () => {
            this.closeModal();
        });

        // Print button
        document.getElementById('printBtn').addEventListener('click', () => {
            this.printRecords();
        });

        // Month filter
        document.getElementById('monthFilter').addEventListener('change', (e) => {
            this.filterByMonth(e.target.value);
        });

        // Eliminar autoselección de día - ahora es completamente manual
        // document.getElementById('date').addEventListener('change', (e) => {
        //     this.autoSelectDayOfWeek(e.target.value);
        // });

        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            const modal = document.getElementById('editModal');
            if (e.target === modal) {
                this.closeModal();
            }
        });
    }

    setDefaultDate() {
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('date').value = today;
        // Ya no autoseleccionamos el día - el usuario debe elegirlo manualmente
    }

    autoSelectDayOfWeek(dateString) {
        // Parsear la fecha como YYYY-MM-DD y crear en zona horaria local
        const [year, month, day] = dateString.split('-').map(Number);
        const date = new Date(year, month - 1, day); // month - 1 porque los meses en JS son 0-11
        
        const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
        const dayOfWeek = days[date.getDay()];
        document.getElementById('dayOfWeek').value = dayOfWeek;
        console.log('Fecha:', dateString, 'Día:', dayOfWeek, 'getDay():', date.getDay()); // Debug
    }

    loadRecords() {
        const stored = localStorage.getItem('hoursRecords');
        return stored ? JSON.parse(stored) : [];
    }

    saveRecords() {
        localStorage.setItem('hoursRecords', JSON.stringify(this.records));
    }

    calculateHours(startTime, endTime) {
        const start = new Date(`2000-01-01T${startTime}`);
        const end = new Date(`2000-01-01T${endTime}`);
        
        let diff = end - start;
        if (diff < 0) {
            diff += 24 * 60 * 60 * 1000; // Add 24 hours if end time is next day
        }
        
        const totalMinutes = Math.floor(diff / 60000);
        const hours = Math.floor(totalMinutes / 60);
        const minutes = totalMinutes % 60;
        
        return { hours, minutes, totalMinutes };
    }

    formatHours(hours, minutes) {
        return `${hours}h ${minutes}m`;
    }

    addRecord() {
        const date = document.getElementById('date').value;
        const startTime = document.getElementById('startTime').value;
        const endTime = document.getElementById('endTime').value;
        const dayOfWeek = document.getElementById('dayOfWeek').value; // Ahora usa la selección manual
        const description = document.getElementById('description').value;

        // Debug detallado
        console.log('=== DEBUG ADD RECORD ===');
        console.log('Fecha seleccionada:', date);
        console.log('Día seleccionado en selector:', dayOfWeek);
        console.log('Valor del selector:', document.getElementById('dayOfWeek').value);
        console.log('========================');

        // Validar que se haya seleccionado un día
        if (!dayOfWeek) {
            this.showNotification('Por favor, selecciona un día de la semana', 'warning');
            return;
        }

        const { hours, minutes, totalMinutes } = this.calculateHours(startTime, endTime);

        const record = {
            id: Date.now(),
            date,
            startTime,
            endTime,
            dayOfWeek, // Usar el día seleccionado manualmente
            description,
            hours,
            minutes,
            totalMinutes,
            createdAt: new Date().toISOString()
        };

        console.log('Registro a guardar:', record);

        this.records.push(record);
        this.saveRecords();
        this.renderRecords();
        this.updateSummary();
        this.populateMonthFilter();

        // Reset form
        document.getElementById('hoursForm').reset();
        this.setDefaultDate();

        // Show success message
        this.showNotification('Registro agregado exitosamente', 'success');
    }

    renderRecords(filteredRecords = null) {
        const recordsList = document.getElementById('recordsList');
        const recordsToRender = filteredRecords || this.records;

        if (recordsToRender.length === 0) {
            recordsList.innerHTML = `
                <div class="empty-state">
                    <h3>No hay registros</h3>
                    <p>Comienza agregando tu primer registro de horas extra</p>
                </div>
            `;
            return;
        }

        // Sort records by date (newest first)
        const sortedRecords = [...recordsToRender].sort((a, b) => {
            console.log('Ordenando:', a.date, b.date, new Date(b.date) - new Date(a.date));
            return new Date(b.date) - new Date(a.date);
        });

        recordsList.innerHTML = sortedRecords.map(record => `
            <div class="record-item" data-id="${record.id}">
                <div class="record-header">
                    <span class="record-date">${this.formatDate(record.date)}</span>
                    <div class="record-hours-container">
                        <span class="record-hours">${this.formatHours(record.hours, record.minutes)}</span>
                        <span class="record-day">${record.dayOfWeek}</span>
                    </div>
                </div>
                <div class="record-details">
                    <strong>Horario:</strong> ${record.startTime} - ${record.endTime}
                    <strong> | Día:</strong> ${record.dayOfWeek}
                </div>
                ${record.description ? `<div class="record-description">${record.description}</div>` : ''}
                <div class="record-actions">
                    <button class="btn btn-edit" onclick="tracker.editRecord(${record.id})">Editar</button>
                    <button class="btn btn-danger" onclick="tracker.deleteRecord(${record.id})">Eliminar</button>
                </div>
            </div>
        `).join('');
    }

    formatDate(dateString) {
        // Parsear correctamente la fecha YYYY-MM-DD
        const [year, month, day] = dateString.split('-').map(Number);
        const date = new Date(year, month - 1, day);
        
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return date.toLocaleDateString('es-ES', options);
    }

    updateSummary() {
        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();
        
        const monthRecords = this.records.filter(record => {
            const recordDate = new Date(record.date);
            return recordDate.getMonth() === currentMonth && 
                   recordDate.getFullYear() === currentYear;
        });

        const days = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
        const dayHours = {};
        
        days.forEach(day => {
            const dayRecords = monthRecords.filter(record => record.dayOfWeek === day);
            const totalMinutes = dayRecords.reduce((sum, record) => sum + record.totalMinutes, 0);
            const hours = Math.floor(totalMinutes / 60);
            const minutes = totalMinutes % 60;
            dayHours[day] = { hours, minutes, totalMinutes };
        });

        const totalMinutes = monthRecords.reduce((sum, record) => sum + record.totalMinutes, 0);
        const totalHours = Math.floor(totalMinutes / 60);
        const totalMinutesRemaining = totalMinutes % 60;

        // Update each day's display
        document.getElementById('hoursLunes').textContent = this.formatHours(dayHours['Lunes'].hours, dayHours['Lunes'].minutes);
        document.getElementById('hoursMartes').textContent = this.formatHours(dayHours['Martes'].hours, dayHours['Martes'].minutes);
        document.getElementById('hoursMiercoles').textContent = this.formatHours(dayHours['Miércoles'].hours, dayHours['Miércoles'].minutes);
        document.getElementById('hoursJueves').textContent = this.formatHours(dayHours['Jueves'].hours, dayHours['Jueves'].minutes);
        document.getElementById('hoursViernes').textContent = this.formatHours(dayHours['Viernes'].hours, dayHours['Viernes'].minutes);
        document.getElementById('hoursSabado').textContent = this.formatHours(dayHours['Sábado'].hours, dayHours['Sábado'].minutes);
        document.getElementById('hoursDomingo').textContent = this.formatHours(dayHours['Domingo'].hours, dayHours['Domingo'].minutes);
        document.getElementById('totalHours').textContent = this.formatHours(totalHours, totalMinutesRemaining);
    }

    populateMonthFilter() {
        const monthFilter = document.getElementById('monthFilter');
        const months = new Set();
        
        this.records.forEach(record => {
            const date = new Date(record.date);
            const monthYear = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            months.add(monthYear);
        });

        const currentValue = monthFilter.value;
        monthFilter.innerHTML = '<option value="">Todos los meses</option>';
        
        Array.from(months).sort().reverse().forEach(monthYear => {
            const [year, month] = monthYear.split('-');
            const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 
                              'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
            const option = document.createElement('option');
            option.value = monthYear;
            option.textContent = `${monthNames[parseInt(month) - 1]} ${year}`;
            monthFilter.appendChild(option);
        });

        monthFilter.value = currentValue;
    }

    filterByMonth(monthYear) {
        if (!monthYear) {
            this.renderRecords();
            return;
        }

        const [year, month] = monthYear.split('-');
        const filtered = this.records.filter(record => {
            const recordDate = new Date(record.date);
            return recordDate.getFullYear() === parseInt(year) && 
                   recordDate.getMonth() + 1 === parseInt(month);
        });

        this.renderRecords(filtered);
    }

    editRecord(id) {
        const record = this.records.find(r => r.id === id);
        if (!record) return;

        document.getElementById('editId').value = record.id;
        document.getElementById('editDate').value = record.date;
        document.getElementById('editStartTime').value = record.startTime;
        document.getElementById('editEndTime').value = record.endTime;
        document.getElementById('editDayOfWeek').value = record.dayOfWeek;
        document.getElementById('editDescription').value = record.description;

        document.getElementById('editModal').style.display = 'block';
    }

    updateRecord() {
        const id = parseInt(document.getElementById('editId').value);
        const recordIndex = this.records.findIndex(r => r.id === id);
        
        if (recordIndex === -1) return;

        const date = document.getElementById('editDate').value;
        const startTime = document.getElementById('editStartTime').value;
        const endTime = document.getElementById('editEndTime').value;
        const dayOfWeek = document.getElementById('editDayOfWeek').value; // Ahora usa la selección manual
        const description = document.getElementById('editDescription').value;

        // Validar que se haya seleccionado un día
        if (!dayOfWeek) {
            this.showNotification('Por favor, selecciona un día de la semana', 'warning');
            return;
        }

        const { hours, minutes, totalMinutes } = this.calculateHours(startTime, endTime);

        this.records[recordIndex] = {
            ...this.records[recordIndex],
            date,
            startTime,
            endTime,
            dayOfWeek, // Usar el día seleccionado manualmente
            description,
            hours,
            minutes,
            totalMinutes,
            updatedAt: new Date().toISOString()
        };

        this.saveRecords();
        this.renderRecords();
        this.updateSummary();
        this.populateMonthFilter();
        this.closeModal();
        this.showNotification('Registro actualizado exitosamente', 'success');
    }

    deleteRecord(id) {
        if (!confirm('¿Estás seguro de que quieres eliminar este registro?')) return;

        this.records = this.records.filter(r => r.id !== id);
        this.saveRecords();
        this.renderRecords();
        this.updateSummary();
        this.populateMonthFilter();
        this.showNotification('Registro eliminado exitosamente', 'info');
    }

    closeModal() {
        document.getElementById('editModal').style.display = 'none';
    }

    printRecords() {
        if (this.records.length === 0) {
            this.showNotification('No hay registros para imprimir', 'warning');
            return;
        }

        // Crear modal de impresión interno (funciona mejor en móviles)
        this.createPrintModal();
    }

    createPrintModal() {
        // Crear modal
        const modal = document.createElement('div');
        modal.id = 'printModal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            z-index: 10000;
            display: flex;
            justify-content: center;
            align-items: center;
            overflow: auto;
        `;

        // Crear contenido del modal
        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: white;
            padding: 20px;
            border-radius: 10px;
            max-width: 90%;
            max-height: 90%;
            overflow: auto;
            position: relative;
        `;

        // Generar HTML para imprimir
        const printHTML = this.generatePrintHTML();
        modalContent.innerHTML = `
            <div style="margin-bottom: 20px;">
                <button id="closePrintModal" style="
                    background: #ff6b9d;
                    color: white;
                    border: none;
                    padding: 10px 20px;
                    border-radius: 5px;
                    cursor: pointer;
                    margin-bottom: 10px;
                ">✖ Cerrar</button>
                <button id="printFromModal" style="
                    background: #28a745;
                    color: white;
                    border: none;
                    padding: 10px 20px;
                    border-radius: 5px;
                    cursor: pointer;
                    margin-left: 10px;
                ">🖨️ Imprimir</button>
            </div>
            <div id="printContent">
                ${printHTML}
            </div>
        `;

        modal.appendChild(modalContent);
        document.body.appendChild(modal);

        // Agregar event listeners
        document.getElementById('closePrintModal').addEventListener('click', () => {
            this.closePrintModal();
        });

        document.getElementById('printFromModal').addEventListener('click', () => {
            this.printFromModal();
        });

        // Cerrar al hacer clic fuera
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closePrintModal();
            }
        });
    }

    closePrintModal() {
        const modal = document.getElementById('printModal');
        if (modal) {
            document.body.removeChild(modal);
        }
    }

    printFromModal() {
        const printContent = document.getElementById('printContent');
        
        // Crear una nueva ventana solo para imprimir (método compatible con móviles)
        const printWindow = window.open('', '_blank');
        
        if (printWindow) {
            printWindow.document.write(printContent.innerHTML);
            printWindow.document.close();
            
            // Esperar a que cargue y luego imprimir
            setTimeout(() => {
                printWindow.print();
                printWindow.close();
            }, 500);
        } else {
            // Si no puede abrir ventana, usar método alternativo
            this.alternativePrint();
        }
    }

    alternativePrint() {
        // Método alternativo: compartir contenido
        const printContent = document.getElementById('printContent');
        
        if (navigator.share) {
            // Usar Web Share API si está disponible
            const blob = new Blob([printContent.innerHTML], { type: 'text/html' });
            const file = new File([blob], 'horas-extras.html', { type: 'text/html' });
            
            navigator.share({
                title: 'Registro de Horas Extras - Evelyn',
                text: 'Registro de horas extras',
                files: [file]
            }).catch(() => {
                this.showNotification('No se pudo compartir. Intenta con otro método.', 'warning');
            });
        } else {
            // Copiar al portapapeles
            const textArea = document.createElement('textarea');
            textArea.value = printContent.innerText;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            
            this.showNotification('Contenido copiado al portapapeles. Pégalo en un documento.', 'success');
        }
    }

    generatePrintHTML() {
        const currentDate = new Date().toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        const summaryData = this.calculatePrintSummary();
        
        return `
            <!DOCTYPE html>
            <html lang="es">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Registro de Horas Extras - Evelyn</title>
                <style>
                    * {
                        margin: 0;
                        padding: 0;
                        box-sizing: border-box;
                    }
                    
                    body {
                        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                        line-height: 1.6;
                        color: #333;
                        padding: 20px;
                    }
                    
                    .header {
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        margin-bottom: 30px;
                        border-bottom: 2px solid #ff6b9d;
                        padding-bottom: 20px;
                    }
                    
                    .header-left {
                        flex: 1;
                    }
                    
                    .header h1 {
                        color: #ff6b9d;
                        font-size: 28px;
                        margin-bottom: 10px;
                    }
                    
                    .header p {
                        color: #666;
                        font-size: 14px;
                    }
                    
                    .header-right {
                        display: flex;
                        align-items: center;
                    }
                    
                    .company-logo {
                        width: 80px;
                        height: 80px;
                        object-fit: contain;
                        border-radius: 8px;
                    }
                    
                    .total-summary {
                        display: flex;
                        justify-content: center;
                        margin-bottom: 30px;
                    }
                    
                    .total-card {
                        background: linear-gradient(135deg, #ff6b9d, #ff8a9e);
                        color: white;
                        padding: 20px 40px;
                        border-radius: 15px;
                        text-align: center;
                        box-shadow: 0 4px 15px rgba(255, 107, 157, 0.3);
                    }
                    
                    .total-card h2 {
                        font-size: 18px;
                        margin-bottom: 10px;
                        font-weight: 500;
                    }
                    
                    .total-card .value {
                        font-size: 36px;
                        font-weight: bold;
                    }
                    
                    .records-table {
                        width: 100%;
                        border-collapse: collapse;
                        margin-top: 20px;
                    }
                    
                    .records-table th,
                    .records-table td {
                        padding: 12px;
                        text-align: left;
                        border: 1px solid #ddd;
                    }
                    
                    .records-table th {
                        background: #ff6b9d;
                        color: white;
                        font-weight: 600;
                    }
                    
                    .records-table tr:nth-child(even) {
                        background: #f9f9f9;
                    }
                    
                    .day-badge {
                        background: #ff8a9e;
                        color: white;
                        padding: 4px 8px;
                        border-radius: 12px;
                        font-size: 12px;
                        font-weight: bold;
                    }
                    
                    .hours-badge {
                        background: #ff6b9d;
                        color: white;
                        padding: 4px 8px;
                        border-radius: 12px;
                        font-size: 12px;
                        font-weight: bold;
                    }
                    
                    .footer {
                        margin-top: 40px;
                        text-align: center;
                        padding-top: 20px;
                        border-top: 1px solid #ddd;
                        color: #666;
                        font-size: 12px;
                    }
                    
                    @media print {
                        body { padding: 15px; }
                        .header { flex-direction: column; text-align: center; gap: 15px; }
                        .company-logo { width: 60px; height: 60px; }
                        .total-card { padding: 15px 30px; }
                        .total-card .value { font-size: 28px; }
                        .no-print { display: none; }
                    }
                </style>
            </head>
            <body>
                <div class="header">
                    <div class="header-left">
                        <h1>🕐 Registro de Horas Extras</h1>
                        <p>Nombre: Evelyn | Fecha de impresión: ${currentDate}</p>
                    </div>
                    <div class="header-right">
                        <img src="images/empresa-photo.png" alt="Empresa" class="company-logo">
                    </div>
                </div>
                
                <div class="total-summary">
                    <div class="total-card">
                        <h2>Total General del Mes</h2>
                        <div class="value">${summaryData.total}</div>
                    </div>
                </div>
                
                <table class="records-table">
                    <thead>
                        <tr>
                            <th>Fecha</th>
                            <th>Día</th>
                            <th>Horario</th>
                            <th>Horas</th>
                            <th>Descripción</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${this.generatePrintTableRows()}
                    </tbody>
                </table>
                
                <div class="footer">
                    <p>Desarrollado con ❤️ por CDAprojet</p>
                    <p>© 2024 - Control de Horas Extras</p>
                </div>
            </body>
            </html>
        `;
    }

    generatePrintTableRows() {
        return this.records
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .map(record => `
                <tr>
                    <td>${this.formatDate(record.date)}</td>
                    <td><span class="day-badge">${record.dayOfWeek}</span></td>
                    <td>${record.startTime} - ${record.endTime}</td>
                    <td><span class="hours-badge">${this.formatHours(record.hours, record.minutes)}</span></td>
                    <td>${record.description || '-'}</td>
                </tr>
            `).join('');
    }

    calculatePrintSummary() {
        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();
        
        const monthRecords = this.records.filter(record => {
            const recordDate = new Date(record.date);
            return recordDate.getMonth() === currentMonth && 
                   recordDate.getFullYear() === currentYear;
        });

        const days = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
        const summary = {};
        
        days.forEach(day => {
            const dayRecords = monthRecords.filter(record => record.dayOfWeek === day);
            const totalMinutes = dayRecords.reduce((sum, record) => sum + record.totalMinutes, 0);
            summary[day.toLowerCase()] = totalMinutes > 0 ? this.formatHours(
                Math.floor(totalMinutes / 60), 
                totalMinutes % 60
            ) : '0h 0m'; // Mostrar 0h 0m en lugar de undefined
        });

        const totalMinutes = monthRecords.reduce((sum, record) => sum + record.totalMinutes, 0);
        summary.total = this.formatHours(
            Math.floor(totalMinutes / 60), 
            totalMinutes % 60
        );

        return summary;
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 10000;
            animation: slideInRight 0.3s ease;
            max-width: 300px;
        `;

        // Set background color based on type
        const colors = {
            success: '#28a745',
            error: '#dc3545',
            warning: '#ffc107',
            info: '#17a2b8'
        };
        notification.style.backgroundColor = colors[type] || colors.info;

        // Add to page
        document.body.appendChild(notification);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize the application
const tracker = new HoursTracker();
