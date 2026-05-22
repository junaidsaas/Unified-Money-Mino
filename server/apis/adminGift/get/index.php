<?php

// $query = "
//     SELECT
//     gt.id,CONCAT('Level ',gt.sent_on_level) AS received_on_level,CONCAT('$',gt.amount) AS amount, gt.status, gt.inserted_date,gt.inserted_time,
//     CONCAT(ut.first_name,' ',ut.last_name) AS sender_name,ut.id AS sender_id,
//     CONCAT(ut2.first_name,' ',ut2.last_name) AS receiver_name, ut2.id AS receiver_id
//     FROM $gift_table AS gt
//     INNER JOIN $users_table AS ut ON gt.sender_ref_id = ut.general_user_ref_id
//     INNER JOIN $users_table AS ut2 ON gt.receiver_ref_id = ut2.general_user_ref_id
//     ORDER BY gt.id DESC
//   ";

  $query = "
    SELECT
    gt.id,CONCAT('Level ',gt.sent_on_level) AS received_on_level,CONCAT('$',gt.amount) AS amount, gt.status, gt.inserted_date,gt.inserted_time,
    CONCAT(ut.first_name,' ',ut.last_name) AS sender_name, gt.sender_ref_id AS sender_id,
    CONCAT(ut2.first_name,' ',ut2.last_name) AS receiver_name, gt.receiver_ref_id AS receiver_id,
    bl.name AS board_name
    FROM $gift_table AS gt
    INNER JOIN $users_table AS ut ON gt.sender_ref_id = ut.general_user_ref_id
    INNER JOIN $users_table AS ut2 ON gt.receiver_ref_id = ut2.general_user_ref_id
    INNER JOIN $dropdown_board_list_table AS bl ON gt.board_ref_id = bl.id
    ORDER BY gt.id DESC
  ";

  $pdo_res = executePDO($query);
  // print_rp($pdo_res);
  $i = 1;
  $arr = array();
  while($row = $pdo_res['data']->fetch()){
    $row['received_date'] = date('M jS Y',strtotime($row['inserted_date'])).', '.$row['inserted_time'];
    unset($row['inserted_date']);
    unset($row['inserted_time']);
    $row['key'] = $i;
    $arr[] = $row;
    $i++;
  }//End while loop

  $statusArr = array(
    array('name' => 'all', 'value' => 'All', 'icon' => 'las la-list-ul'),
    array('name' => 'approved', 'value' => 'Approved', 'icon' => 'las la-check-circle'),
    array('name' => 'unapproved', 'value' => 'Unapproved', 'icon' => 'las la-exclamation-circle'),
  );
  $res = array('status' => true, 'data' => $arr, 'statusList' => $statusArr);


echo json_encode($res);
