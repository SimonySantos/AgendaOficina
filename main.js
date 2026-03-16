document.addEventListener('DOMContentLoaded', function() {
  const calendarEl = document.getElementById('calendar');
  let selectedEvent = null;
  const events = [];

  const calendar = new FullCalendar.Calendar(calendarEl, {
    initialView: 'dayGridMonth',
    height: '100%',
    locale: 'pt-br',
    events: events,
    selectable: true,
    select: function(info) {
      document.getElementById('data').value = info.startStr;
      selectedEvent = null;
    },
    eventClick: function(info) {
      selectedEvent = info.event;
      const props = info.event.extendedProps;
      document.getElementById('nome').value = props.nome || '';
      document.getElementById('telefone').value = props.telefone || '';
      document.getElementById('matricula').value = info.event.title.split(' - ')[0] || '';
      document.getElementById('servico').value = props.servico || '';
      document.getElementById('obs').value = props.obs || '';
      document.getElementById('data').value = info.event.startStr || '';
    }
  });

  calendar.render();

  document.getElementById('add-event').addEventListener('click', () => {
    const nome = document.getElementById('nome').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const matricula = document.getElementById('matricula').value.trim();
    const servico = document.getElementById('servico').value.trim();
    const obs = document.getElementById('obs').value.trim();
    const data = document.getElementById('data').value;

    if(!nome || !matricula || !servico || !data) {
      return alert('Preencha todos os campos obrigatórios: Nome, Matrícula, Serviço e Data.');
    }

    const title = `${matricula} - ${servico}`;

    if(selectedEvent) {
      selectedEvent.setProp('title', title);
      selectedEvent.setExtendedProp('nome', nome);
      selectedEvent.setExtendedProp('telefone', telefone);
      selectedEvent.setExtendedProp('servico', servico);
      selectedEvent.setExtendedProp('obs', obs);
      selectedEvent.setStart(data);
      selectedEvent = null;
    } else {
      const id = String(events.length + 1);
      const newEvent = { id, title, start: data, extendedProps: { nome, telefone, servico, obs } };
      calendar.addEvent(newEvent);
      events.push(newEvent);
    }

    // Limpa formulário
    document.getElementById('nome').value = '';
    document.getElementById('telefone').value = '';
    document.getElementById('matricula').value = '';
    document.getElementById('servico').value = '';
    document.getElementById('obs').value = '';
    document.getElementById('data').value = '';
  });

  document.getElementById('delete-event').addEventListener('click', () => {
    if(!selectedEvent) return alert('Clique em um evento para cancelar.');
    if(confirm('Deseja realmente cancelar este agendamento?')) {
      selectedEvent.remove();
      selectedEvent = null;
      document.getElementById('nome').value = '';
      document.getElementById('telefone').value = '';
      document.getElementById('matricula').value = '';
      document.getElementById('servico').value = '';
      document.getElementById('obs').value = '';
      document.getElementById('data').value = '';
    }
  });
});