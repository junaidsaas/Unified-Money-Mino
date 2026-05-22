<?php

  $boardUrlName = @$_GET['board'];
  $query = "
    SELECT 
    gu.id,CONCAT(gu.first_name,' ',gu.last_name) AS name,gu.email,gu.contact_number,gu.board_options_ref_id,gu.current_level,gu.status,gu.inserted_date,gu.inserted_time,gu.external_form,
    ut.username
    FROM $general_users_table AS gu
    INNER JOIN $users_table AS ut ON gu.id = ut.general_user_ref_id
  ";

  if($boardUrlName){
    $boardData = dbQuery("SELECT id,dollar FROM $dropdown_board_list_table WHERE urlName = '$boardUrlName'");
    $boardData = $boardData['data'][0];
    $boardId = $boardData['id'];
    $query .= " WHERE gu.board_options_ref_id = '$boardId'";

    $boardDollar = array();
    $boardDollar[$boardData['id']] = explode('=>',$boardData['dollar']);

  }else{
    $boardData = dbQuery("SELECT id,dollar FROM $dropdown_board_list_table");
    $boardDollar = array();
    foreach($boardData['data'] as $v){
      $boardDollar[$v['id']] = explode('=>',$v['dollar']);
    }//End foreach
    
  }//End iff condition


  $pdo_res = executePDO($query);
  // print_r($pdo_res);
  $i = 1;
  $arr = array();
  while($row = $pdo_res['data']->fetch()){
    $row['join_date'] = date('M jS Y',strtotime($row['inserted_date'])).', '.$row['inserted_time'];
    $row['registered_by'] = $row['external_form'] ? 'Web' : 'App';
    $row['name'] = $row['name'].' ('.$row['username'].')';
    $row['current_level'] = 'Level '.$row['current_level'].' - ($'.$boardDollar[$row['board_options_ref_id']][$row['current_level']-1].')';
    unset($row['external_form']);
    unset($row['inserted_date']);
    unset($row['inserted_time']);
    $row['key'] = $i;
    $arr[] = $row;
    $i++;
  }//End while loop
  $statusArr = array(
    array('name' => 'all', 'value' => 'All', 'icon' => 'las la-list-ul'),
    array('name' => 'active', 'value' => 'Active', 'icon' => 'las la-check-circle'),
    array('name' => 'in_active', 'value' => 'In Active', 'icon' => 'las la-exclamation-circle'),
    array('name' => 'delete', 'value' => 'Deleted', 'icon' => 'las la-times-circle'),
  );


  $res = array('status' => true, 'data' => $arr, 'statusList' => $statusArr);

  echo json_encode($res);
