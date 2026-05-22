<?php
  $res = dbQuery(
    "SELECT
    gu.board_options_ref_id,gu.current_level,
    bt.totalReferralPerLevel,bt.totalLevel,bt.name AS board_name
    FROM $general_users_table AS gu
    INNER JOIN $dropdown_board_list_table AS bt ON gu.board_options_ref_id = bt.id
    WHERE gu.id = '$session_general_user_id'
  ");
  $data = $res['data'][0];
  if($data['current_level'] == $data['totalLevel']){
    $arr = array('next_level' => '', 'completed_per' => '100', 'remaining_per' => '00');
  }else{
    $refCount = dbQuery("SELECT COUNT(id) AS refCount FROM $general_users_table WHERE sponsor_ref_id = '$session_general_user_id' AND COALESCE(ref_count_level,'') != 'true'");
    $refCount = $refCount['data'][0]['refCount'];
    $percentage = round(($refCount / $data['totalReferralPerLevel']) * 100);
    $arr = array('next_level' => ($data['current_level']+1), 'completed_per' => $percentage, 'remaining_per' => (100-$percentage));
  }//End if condition

  $arr['totalDirectRef'] = get_total_direct_referral();

  $inDirectRef = dbQuery("SELECT COUNT(id) AS totalRef FROM $general_users_table WHERE sponsor_parent_ref_id REGEXP '=>$session_general_user_id=>[0-9]'");
  $arr['totalInDirectRef'] = @$inDirectRef['data'][0]['totalRef'];


  $data = array_merge($data,$arr);
  //print_rp($data);

  echo json_encode(array('status' => true, 'data' => $data));
