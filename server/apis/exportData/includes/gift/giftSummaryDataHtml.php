<?php

  $pdf = $exportIn === 'pdf' ? true : false;
  $htmlBody = '
    <table width="100%" class="list_table" cellspacing="0px">
      <tr>
        <th width="5%">Sr</th>
        <th width="17%">Sender Name</th>
        <th width="17%">Receiver Name</th>
        <th width="18%">Board Name</th>
        <th width="13%">Received on Level</th>
        <th width="7%">Amount</th>
        <th width="5%">Status</th>
        <th width="18%">Received Date</th>
      </tr>
    ';

  foreach ($arr as $value) {
    $htmlBody .= '
      <tr>
        <td>' . $value['key'] . '</td>
        <td>' . $value['sender_name'] . '</td>
        <td>' . $value['receiver_name'] . '</td>
        <td>' . $value['board_name'] . '</td>
        <td>' . $value['received_on_level'] . '</td>
        <td>' . $value['amount'] . '</td>
        <td>' . ucwords(str_replace('_',' ',$value['status'])) . '</td>
        <td>' . $value['received_date'] . '</td>
      </tr>
    ';
  } //End foreach

  $html = $htmlHeader.$htmlBody.$htmlFooter;

?>