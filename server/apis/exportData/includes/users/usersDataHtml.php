<?php

  $pdf = $exportIn === 'pdf' ? true : false;
  $htmlBody = '
    <table width="100%" class="list_table" cellspacing="0px">
      <tr>
        <th width="5%">Sr</th>
        <th width="18%">Full name</th>
        <th width="11%">Username</th>
        <th width="18%">Email Address</th>
        <th width="14%">Contact Number</th>
        '.($pdf ? '' : '<th>Country</th>').'
        '.($pdf ? '' : '<th>Board Name</th>').'
        '.($pdf ? '' : '<th>Current Level</th>').'
        '.($pdf ? '' : '<th>Sponsor Name</th>').
        '<th width="8%">Reg. By</th>
        '.($pdf ? '' : '<th>Payment Method</th>').'
        '.($pdf ? '' : '<th>Paypal Email</th>').'
        '.($pdf ? '' : '<th>Zelle Email/Phone</th>').'
        '.($pdf ? '' : '<th>Cash App Code</th>').'
        <th width="8%">Status</th>
        <th width="18%">Join Date</th>
      </tr>
    ';

  foreach ($arr as $value) {
    $htmlBody .= '
      <tr>
        <td>' . $value['key'] . '</td>
        <td>' . $value['name'] . '</td>
        <td>' . $value['username'] . '</td>
        <td>' . $value['email'] . '</td>
        <td>' . $value['contact_number'] . '</td>
        '.($pdf ? '' : '<td>' . $value['country_name'] . '</td>').'
        '.($pdf ? '' : '<td>' . $value['board_name'] . '</td>').'
        '.($pdf ? '' : '<td>Level ' . $value['current_level'] . '</td>').'
        '.($pdf ? '' : '<td>' . ($value['sponsor_name'] ? $value['sponsor_name'] : '-') . '</td>').'
        <td>' . $value['registered_by'] . '</td>
        '.($pdf ? '' : '<td>' . $value['payment_method'] . '</td>').'
        '.($pdf ? '' : '<td>' . ($value['paypal_email'] ? $value['paypal_email'] : '-') . '</td>').'
        '.($pdf ? '' : '<td>' . ($value['zelle_email_phone'] ? $value['zelle_email_phone'] : '-') . '</td>').'
        '.($pdf ? '' : '<td>' . ($value['cash_app_code'] ? $value['cash_app_code'] : '-') . '</td>').'
        <td>' . ucwords(str_replace('_',' ',$value['status'])) . '</td>
        <td>' . $value['join_date'] . '</td>
      </tr>
    ';
  } //End foreach

  $html = $htmlHeader.$htmlBody.$htmlFooter;

?>