<?php

  $query = "
    SELECT 
    gu.id,CONCAT(gu.first_name,' ',gu.last_name) AS name,gu.email,gu.contact_number,gu.status,gu.inserted_date,gu.inserted_time,gu.external_form,gu.paypal_email,gu.zelle_email_phone,gu.cash_app_code,gu.current_level,
    ut.username, ct.name AS country_name, db.name AS board_name, pt.name AS payment_method,
    CONCAT(gu2.first_name,' ',gu2.last_name) AS sponsor_name
    FROM $general_users_table AS gu
    INNER JOIN $users_table AS ut ON gu.id = ut.general_user_ref_id
    LEFT JOIN $general_users_table AS gu2 ON gu.sponsor_ref_id = gu2.id
    INNER JOIN $dropdown_country_list_table AS ct ON gu.country_ref_id = ct.id
    INNER JOIN $dropdown_board_list_table AS db ON gu.board_options_ref_id = db.id
    INNER JOIN $dropdown_payment_method_list_table AS pt ON gu.payment_method_ref_id = pt.id
  ";
  $pdo_res = executePDO($query);
  // print_rp($pdo_res);
  $i = 1;
  $arr = array();
  while($row = $pdo_res['data']->fetch()){
    $row['join_date'] = date('M jS Y',strtotime($row['inserted_date'])).', '.$row['inserted_time'];
    $row['registered_by'] = $row['external_form'] ? 'Web' : 'App';
    unset($row['external_form']);
    unset($row['inserted_date']);
    unset($row['inserted_time']);
    $row['key'] = $i;
    $arr[] = $row;
    $i++;
  }//End while loop

  // $arr;
