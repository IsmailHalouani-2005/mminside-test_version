<?php

class Controller
{
    protected function json($data, $status = 200)
    {
        header("Content-Type: application/json");
        http_response_code($status);
        echo json_encode($data);
        exit();
    }

    protected function sendSuccess($data, $msg = "Success")
    {
        $this->json([
            'status' => true,
            'data' => $data,
            'msg' => $msg
        ]);
    }

    protected function sendError($msg, $status = 400)
    {
        $this->json([
            'status' => false,
            'data' => null,
            'msg' => $msg
        ], $status);
    }
}
