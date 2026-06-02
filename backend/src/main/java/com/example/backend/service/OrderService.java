package com.example.backend.service;

import com.example.backend.dto.*;
import com.example.backend.entity.*;
import com.example.backend.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class OrderService {

    private final OrderRepository orderRepository;

    public List<OrderDto> getAllOrders() {
        return orderRepository.findAll().stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @SuppressWarnings("null")
    public OrderDto getOrderById(Long id) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found with id: " + id));
        return convertToDto(order);
    }

    public OrderDto getOrderByOrderNumber(String orderNumber) {
        Order order = orderRepository.findByOrderNumber(orderNumber)
                .orElseThrow(() -> new RuntimeException("Order not found with order number: " + orderNumber));
        return convertToDto(order);
    }

    public List<OrderDto> getOrdersByCustomerEmail(String customerEmail) {
        return orderRepository.findByCustomerEmail(customerEmail).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    public List<OrderDto> getOrdersByStatus(Order.OrderStatus status) {
        return orderRepository.findByStatus(status).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    public OrderDto createOrder(OrderDto orderDto) {
        Order order = convertToEntity(orderDto);
        order.setOrderNumber(generateOrderNumber());
        order.setCreatedAt(LocalDateTime.now());
        order.setUpdatedAt(LocalDateTime.now());
        
        if (order.getStatus() == null) {
            order.setStatus(Order.OrderStatus.PENDING);
        }
        
        if (order.getPaymentStatus() == null) {
            order.setPaymentStatus(Order.PaymentStatus.PENDING);
        }

        Order savedOrder = orderRepository.save(order);
        return convertToDto(savedOrder);
    }

    @SuppressWarnings("null")
    public OrderDto updateOrderStatus(Long id, Order.OrderStatus status) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found with id: " + id));
        order.setStatus(status);
        order.setUpdatedAt(LocalDateTime.now());
        Order updatedOrder = orderRepository.save(order);
        return convertToDto(updatedOrder);
    }

    @SuppressWarnings("null")
    public OrderDto updatePaymentStatus(Long id, Order.PaymentStatus paymentStatus) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found with id: " + id));
        order.setPaymentStatus(paymentStatus);
        order.setUpdatedAt(LocalDateTime.now());
        Order updatedOrder = orderRepository.save(order);
        return convertToDto(updatedOrder);
    }

    @SuppressWarnings("null")
    public void deleteOrder(Long id) {
        if (!orderRepository.existsById(id)) {
            throw new RuntimeException("Order not found with id: " + id);
        }
        orderRepository.deleteById(id);
    }

    private OrderDto convertToDto(Order order) {
        List<OrderItemDto> itemDtos = order.getItems() == null ? new ArrayList<>() :
                order.getItems().stream()
                        .map(this::convertOrderItemToDto)
                        .collect(Collectors.toList());

        return new OrderDto(
                order.getId(),
                order.getOrderNumber(),
                order.getCustomerName(),
                order.getCustomerEmail(),
                order.getCustomerPhone(),
                itemDtos,
                order.getTotalAmount(),
                order.getStatus(),
                order.getPaymentStatus(),
                convertAddressToDto(order.getShippingAddress()),
                convertAddressToDto(order.getBillingAddress()),
                order.getCreatedAt(),
                order.getUpdatedAt(),
                order.getEstimatedDelivery(),
                order.getTrackingNumber()
        );
    }

    private Order convertToEntity(OrderDto dto) {
        Order order = new Order();
        order.setOrderNumber(dto.getOrderNumber());
        order.setCustomerName(dto.getCustomerName());
        order.setCustomerEmail(dto.getCustomerEmail());
        order.setCustomerPhone(dto.getCustomerPhone());
        order.setTotalAmount(dto.getTotalAmount());
        order.setStatus(dto.getStatus());
        order.setPaymentStatus(dto.getPaymentStatus());
        order.setShippingAddress(convertDtoToAddress(dto.getShippingAddress()));
        order.setBillingAddress(convertDtoToAddress(dto.getBillingAddress()));
        order.setEstimatedDelivery(dto.getEstimatedDelivery());
        order.setTrackingNumber(dto.getTrackingNumber());

        List<OrderItem> items = dto.getItems() == null ? new ArrayList<>() :
                dto.getItems().stream()
                        .map(itemDto -> convertDtoToOrderItem(itemDto, order))
                        .collect(Collectors.toList());
        order.setItems(items);

        return order;
    }

    private OrderItem convertDtoToOrderItem(OrderItemDto dto, Order order) {
        OrderItem item = new OrderItem();
        item.setProductId(dto.getProductId());
        item.setProductName(dto.getProductName());
        item.setProductImage(dto.getProductImage());
        item.setQuantity(dto.getQuantity());
        item.setPrice(dto.getPrice());
        item.setSize(dto.getSize());
        item.setColor(dto.getColor());
        item.setOrder(order);
        return item;
    }

    private OrderItemDto convertOrderItemToDto(OrderItem item) {
        return new OrderItemDto(
                item.getId(),
                item.getProductId(),
                item.getProductName(),
                item.getProductImage(),
                item.getQuantity(),
                item.getPrice(),
                item.getSize(),
                item.getColor()
        );
    }

    private AddressDto convertAddressToDto(Address address) {
        if (address == null) return null;
        return new AddressDto(
                address.getStreet(),
                address.getCity(),
                address.getState(),
                address.getZipCode(),
                address.getCountry()
        );
    }

    private Address convertDtoToAddress(AddressDto dto) {
        if (dto == null) return null;
        return new Address(
                dto.getStreet(),
                dto.getCity(),
                dto.getState(),
                dto.getZipCode(),
                dto.getCountry()
        );
    }

    private String generateOrderNumber() {
        return "ORD-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
    }
}
