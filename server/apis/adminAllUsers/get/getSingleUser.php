<?php
$res = dbQuery("
  SELECT 
  gu.id,CONCAT(gu.first_name,' ',gu.last_name) AS name,gu.email,gu.contact_number,gu.status,gu.inserted_date,gu.inserted_time,gu.external_form,gu.paypal_email,gu.current_level,
  ut.username,ut.password,ut.profileImage,
  bl.name AS board_name,
  py.name AS payment_method_name,
  ct.name AS country_name,
  CONCAT(gu2.first_name,' ',gu2.last_name) AS sponsor_name
  FROM $general_users_table AS gu
  INNER JOIN $dropdown_board_list_table AS bl ON gu.board_options_ref_id = bl.id
  LEFT JOIN $dropdown_payment_method_list_table AS py ON gu.payment_method_ref_id = py.id
  LEFT JOIN $dropdown_country_list_table AS ct ON gu.country_ref_id = ct.id
  LEFT JOIN $general_users_table AS gu2 ON gu.sponsor_ref_id = gu2.id
  INNER JOIN $users_table AS ut ON gu.id = ut.general_user_ref_id
  WHERE gu.id = '$value'
");
// print_rp($res);
if($res['status']){
  $res['data'] = $res['data'][0];
  $res['data']['profileImage'] = $res['data']['profileImage'] ? $domainPath.'/uploads/user_profiles/'.$res['data']['profileImage'] : '';
  $res['data']['external_form'] = $res['data']['external_form'] ? 'Web' : 'App';
  $res['data']['join_date'] = date('M jS Y',strtotime($res['data']['inserted_date'])).', '.$res['data']['inserted_time'];
  $res['data']['totalDirectRef'] = get_total_direct_referral($res['data']['id']);
}//End if condition

echo json_encode($res);

?>