function generateTable() {
    let rows = parseInt(document.getElementById('rows').value);
    let columns = parseInt(document.getElementById('columns').value);
    let tableContainer = document.getElementById('tableContainer');
    
    let tableHTML = '<table>';
    
    for (let i = 1; i <= rows; i++) {
       tableHTML += '<tr>';

       for (let j = 1; j <= columns; j++) {
          tableHTML += '<td>' + (i * j) + '</td>';
       }
       tableHTML += '</tr>';
    }
    
    tableHTML += '</table>';
    
    tableContainer.innerHTML = tableHTML;
}

