<?php

  $res = array('status' => true);

  #Getting Users count data

  $dt = dbQuery("SELECT COUNT(id) AS totalUsers FROM $users_table WHERE general_user_ref_id != ''");
  $res['data']['totalUsers'] = $dt['data'][0]['totalUsers'];

  $dt = dbQuery("SELECT COUNT(id) AS totalActiveUsers FROM $users_table WHERE status = '1' AND general_user_ref_id != ''");
  $res['data']['totalActiveUsers'] = $dt['data'][0]['totalActiveUsers'];

  $dt = dbQuery("SELECT COUNT(id) AS totalInActiveUsers FROM $users_table WHERE (status = '2' OR status = '4') AND general_user_ref_id != ''");
  $res['data']['totalInActiveUsers'] = $dt['data'][0]['totalInActiveUsers'];

  $dt = dbQuery("SELECT COUNT(id) AS totalDeletedUsers FROM $users_table WHERE status = '5' AND general_user_ref_id != ''");
  $res['data']['totalDeletedUsers'] = $dt['data'][0]['totalDeletedUsers'];


  #Getting Ticket Count data
  $dt = dbQuery("SELECT COUNT(id) AS totalTickets FROM $ticket_generation_table");
  $res['data']['totalTickets'] = $dt['data'][0]['totalTickets'];

  $dt = dbQuery("SELECT COUNT(id) AS totalRepliedTickets FROM $ticket_generation_table WHERE status = 'answered'");
  $res['data']['totalRepliedTickets'] = $dt['data'][0]['totalRepliedTickets'];

  $dt = dbQuery("SELECT COUNT(id) AS totalRemainedTickets FROM $ticket_generation_table WHERE (status = 'question' OR status = 'open')");
  $res['data']['totalRemainedTickets'] = $dt['data'][0]['totalRemainedTickets'];

  $dt = dbQuery("SELECT COUNT(id) AS totalClosedTickets FROM $ticket_generation_table WHERE status = 'closed'");
  $res['data']['totalClosedTickets'] = $dt['data'][0]['totalClosedTickets'];


  // print_rp($res);
  echo json_encode($res);

?>