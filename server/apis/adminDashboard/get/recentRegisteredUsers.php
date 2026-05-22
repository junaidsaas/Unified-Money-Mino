<?php

  $res = dbQuery("
    SELECT gu.id,CONCAT(gu.first_name,' ',gu.last_name) AS name,gu.inserted_date,gu.inserted_time,
    bt.name AS board_name,
    ut.profileImage
    FROM $general_users_table AS gu
    INNER JOIN $dropdown_board_list_table AS bt ON gu.board_options_ref_id = bt.id
    LEFT JOIN $users_table AS ut ON gu.id = ut.general_user_ref_id
    WHERE ut.status = '1'
    ORDER BY gu.id DESC LIMIT 4
  ");

  foreach($res['data'] as $k => $v){
    $v['profileImage'] = $v['profileImage'] ? $domainPath."/uploads/user_profiles/".$v['profileImage'] : '';
    $v['join_date'] = date('M jS Y',strtotime($v['inserted_date']));
    $res['data'][$k] = $v;
  }//End foreach

  // print_rp($res);
  echo json_encode($res);
  
?>