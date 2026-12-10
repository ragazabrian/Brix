/* Brix Platform - Java Enterprise Supply Chain & OFCI Microservice (Zero-Dependency JDK 17+)
 * Compile & Run: javac BrixSupplyChainService.java && java BrixSupplyChainService
 * Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.
 */
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;

public class BrixSupplyChainService {
    private static final int PORT = 8082;

    public static void main(String[] args) throws IOException {
        HttpServer server = HttpServer.create(new InetSocketAddress(PORT), 0);

        server.createContext("/api/java/v1/health", exchange ->
            sendJson(exchange, 200, "{\"status\":\"ok\",\"service\":\"brix-java-supply-chain\",\"runtime\":\"Java/JDK\"}")
        );

        server.createContext("/api/java/v1/ofci-packages", exchange ->
            sendJson(exchange, 200, "["
                + "{\"code\":\"OFCI-EL-0001\",\"vendor\":\"VoltaGrid Power\",\"campus\":\"DFW 11.034\",\"floatDays\":-15,\"status\":\"critical\"},"
                + "{\"code\":\"OFCI-LC-0003\",\"vendor\":\"CryoCore Systems\",\"campus\":\"DFW 11.034\",\"floatDays\":4,\"status\":\"on-track\"},"
                + "{\"code\":\"OFCI-GN-0007\",\"vendor\":\"IronPeak Generation\",\"campus\":\"IAD 08.112\",\"floatDays\":-4,\"status\":\"at-risk\"}"
                + "]")
        );

        server.createContext("/api/java/v1/cash-forecast", exchange ->
            sendJson(exchange, 200, "{\"currency\":\"USD\",\"portfolioCapexBillions\":5.35,\"supplierTbdReserveMillions\":42.5,\"q4DrawMillions\":318.4}")
        );

        server.setExecutor(null);
        server.start();
        System.out.println("Brix Java Supply Chain API listening on http://localhost:" + PORT);
    }

    private static void sendJson(HttpExchange exchange, int status, String body) throws IOException {
        exchange.getResponseHeaders().set("Content-Type", "application/json; charset=UTF-8");
        exchange.getResponseHeaders().set("Access-Control-Allow-Origin", "*");
        exchange.getResponseHeaders().set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
        if ("OPTIONS".equalsIgnoreCase(exchange.getRequestMethod())) {
            exchange.sendResponseHeaders(204, -1);
            exchange.close();
            return;
        }
        byte[] bytes = body.getBytes(StandardCharsets.UTF_8);
        exchange.sendResponseHeaders(status, bytes.length);
        try (OutputStream os = exchange.getResponseBody()) {
            os.write(bytes);
        }
    }
}
