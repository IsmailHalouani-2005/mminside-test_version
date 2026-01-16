<?php

class Controller
{
    protected function getInput()
    {
        // Check for JSON input
        $contentType = $_SERVER["CONTENT_TYPE"] ?? '';
        if (strpos($contentType, "application/json") !== false) {
            $content = file_get_contents("php://input");
            $data = json_decode($content, true);
            return $data ?? [];
        }
        // Default to $_POST
        return $_POST;
    }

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
