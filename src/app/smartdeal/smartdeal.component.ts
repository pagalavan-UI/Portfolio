import { Component } from '@angular/core';

@Component({
  selector: 'app-smartdeal',
  templateUrl: './smartdeal.component.html',
  styleUrls: ['./smartdeal.component.css']
})
export class SmartdealComponent {
  readonly modules = [
    {
      label: 'Inventory',
      title: 'Keep the catalog and stock in sync.',
      description: 'Manage SKUs, categories, and custom attributes in one place. Track stock levels and use bulk actions to keep large catalogs current.',
      capabilities: ['Product catalog', 'Stock tracking', 'Bulk updates'],
      image: 'assets/smartdeal-inventory.webp'
    },
    {
      label: 'Billing',
      title: 'Handle subscriptions and one-time payments.',
      description: 'Manage invoices, recurring payments, and pricing tiers through a single billing workflow.',
      capabilities: ['Invoices', 'Recurring payments', 'Plan management'],
      image: 'assets/smartdeal-billing.webp'
    },
    {
      label: 'Reports',
      title: 'See what is changing across the business.',
      description: 'Use dashboards, charts, and filters to review sales, inventory trends, and account activity.',
      capabilities: ['Sales dashboards', 'Inventory trends', 'Report filters'],
      image: 'assets/smartdeal-reports.webp'
    },
    {
      label: 'Enquiries',
      title: 'Give customer requests a clear destination.',
      description: 'Capture enquiries and feedback through dedicated forms, then route each request to the appropriate team.',
      capabilities: ['Enquiry forms', 'Feedback', 'Request routing'],
      image: 'assets/smartdeal-enquiries.webp'
    },
    {
      label: 'Delivery details',
      title: 'Collect the details a delivery needs.',
      description: 'Capture phone and address information with field validation. Customers can save multiple addresses for future orders.',
      capabilities: ['Address validation', 'Saved addresses', 'Contact information'],
      image: 'assets/smartdeal-delivery.webp'
    }
  ];

  activeModule = this.modules[0];
}
