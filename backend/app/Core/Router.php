<?php

class Router
{
    private $routes = [];

    public function add($method, $path, $controller, $action)
    {
        $this->routes[] = [
            'method' => $method,
            'path' => $path,
            'controller' => $controller,
            'action' => $action
        ];
    }

    public function dispatch($uri, $method)
    {
        // Nettoyage de l'URI (retirer les query params et le prefixe du script si besoin)
        $uri = explode('?', $uri)[0];
        // Si l'URI contient le nom du script (api_v2.php), on l'enlève pour matcher les routes
        $scriptName = $_SERVER['SCRIPT_NAME'];
        if (strpos($uri, $scriptName) === 0) {
            $uri = substr($uri, strlen($scriptName));
        }
        $uri = '/' . trim($uri, '/');


        foreach ($this->routes as $route) {
            if ($route['path'] === $uri && $route['method'] === $method) {
                $controllerName = $route['controller'];
                $actionName = $route['action'];

                require_once __DIR__ . "/../Controllers/$controllerName.php";
                $controller = new $controllerName();
                $controller->$actionName();
                return;
            }
        }

        // 404 Not Found
        header("HTTP/1.0 404 Not Found");
        echo json_encode(['status' => false, 'msg' => 'Route not found']);
    }
}
