<?php

  $query = "
    SELECT 
    gu.id,CONCAT(gu.first_name,' ',gu.last_name) AS name,gu.email,gu.contact_number,gu.current_level,gu.status,gu.inserted_date,gu.inserted_time,
    ut.username
    FROM $general_users_table AS gu
    INNER JOIN $users_table AS ut ON gu.id = ut.general_user_ref_id
    WHERE gu.sponsor_ref_id = '$session_general_user_id'";
  $pdo_res = executePDO($query);
  $i = 1;
  $arr = array();
  while($row = $pdo_res['data']->fetch()){
    $row['name'] = $row['name'].' ('.$row['username'].')';
    $row['current_level'] = 'Level '.$row['current_level'];
    $row['join_date'] = date('M jS Y',strtotime($row['inserted_date'])).', '.$row['inserted_time'];
    unset($row['inserted_date']);
    unset($row['inserted_time']);
    unset($row['username']);
    $row['key'] = $i;
    $arr[] = $row;
    $i++;
  }//End while loop
  $statusArr = array(
    array('name' => 'all', 'value' => 'All', 'icon' => 'las la-list-ul'),
    array('name' => 'active', 'value' => 'Active', 'icon' => 'las la-check-circle'),
    array('name' => 'in_active', 'value' => 'In Active', 'icon' => 'las la-exclamation-circle'),
  );


  $res = array('status' => true, 'data' => $arr, 'statusList' => $statusArr);

  echo json_encode($res);
