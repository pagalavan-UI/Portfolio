import { Component } from '@angular/core';

@Component({
  selector: 'app-mobileoverview',
  templateUrl: './mobileoverview.component.html',
  styleUrls: ['./mobileoverview.component.css']
})
export class MobileoverviewComponent {
  readonly workflows = [
    {
      label: 'Browse',
      title: 'Find products faster.',
      description: 'Browse categories and pricing tiers while checking SKU and stock information from the same flow.',
      screen: 'Product catalog',
      rows: [
        { title: 'Categories', detail: 'Browse the catalog' },
        { title: 'Product details', detail: 'Review pricing and SKU' },
        { title: 'Availability', detail: 'Check current stock' }
      ]
    },
    {
      label: 'Checkout',
      title: 'Get from cart to confirmation.',
      description: 'Use a saved address or enter a new one, then pay with the Razorpay integration.',
      screen: 'Checkout',
      rows: [
        { title: 'Delivery address', detail: 'Choose or add an address' },
        { title: 'Payment', detail: 'Continue with Razorpay' },
        { title: 'Confirmation', detail: 'Review the order' }
      ]
    },
    {
      label: 'Track',
      title: 'Follow an order after checkout.',
      description: 'See where an order is in its lifecycle, receive status notifications, and review sales and delivery trends in reports.',
      screen: 'Order status',
      rows: [
        { title: 'Confirmed', detail: 'Order received' },
        { title: 'Dispatched', detail: 'Shipment on its way' },
        { title: 'Delivered', detail: 'Order complete' }
      ]
    }
  ];

  activeWorkflow = this.workflows[0];
}
