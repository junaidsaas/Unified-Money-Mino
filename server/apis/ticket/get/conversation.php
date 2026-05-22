<?php
  $res = dbQuery("
    SELECT 
    tc.*,
    CONCAT(uta.first_name,' ',uta.last_name) AS admin_name, uta.profileImage AS admin_img,
    CONCAT(utc.first_name,' ',utc.last_name) AS client_name, utc.profileImage AS client_img
    FROM $ticket_conversation_table AS tc 
    LEFT JOIN $users_table AS uta ON tc.admin_ref_id = uta.id
    LEFT JOIN $users_table AS utc ON tc.client_ref_id = utc.general_user_ref_id
    WHERE tc.ticket_ref_id = '$value' ORDER BY tc.id DESC
  ");
  
  #Getting first message
  $firstMsg = dbQuery("
    SELECT 
    tg.message,tg.inserted_by,tg.inserted_date,tg.inserted_time,tg.status,
    CONCAT(utc.first_name,' ',utc.last_name) AS client_name, utc.profileImage AS client_img, utc.general_user_ref_id AS client_ref_id
    FROM $ticket_generation_table AS tg
    INNER JOIN $users_table AS utc ON tg.inserted_by = utc.id
    WHERE tg.id = '$value'
  ");
  // print_rp($firstMsg);
  $firstMsg = $firstMsg['data'][0];
  $firstMsg['key'] = '0';
  $res['data'][] = $firstMsg;
  $res['currentStatus'] = $firstMsg['status'];
  $res['ticket_owner_ref_id'] = $firstMsg['inserted_by'];

   //print_rp($firstMsg);
  // print_rp($res['data']);
  //die();

  $client_data = array();
  foreach($res['data'] as $k => $v){
    $v['profile_img'] = @$v['client_img'] ? $v['client_img'] : @$v['admin_img'];
    $v['profile_img'] = $v['profile_img'] ? $domainPath."/uploads/user_profiles/".$v['profile_img'] : '';
    $v['name'] = @$v['client_ref_id'] ? $v['client_name'] : @$v['admin_name'];
    $v['inserted_date'] = ucfirst(set_date($v['inserted_date'].$v['inserted_time'],true));
    
    if(@$v['admin_ref_id']){
      $v['badge'] = 'Operator';
      $v['title'] = 'Staff';
      $v['color'] = '#5cb85c';
    }//End if condition

    if(@$v['client_ref_id']){
      $v['badge'] = 'Owner';
      $v['title'] = 'General User';
      $v['color'] = '#5bc0de';
    }//End if condition

    $res['data'][$k] = $v;
  }//End foreach

  
  echo json_encode($res);
?>