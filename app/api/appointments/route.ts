import { NextRequest, NextResponse } from 'next/server';
import { Appointment } from '@/lib/types';

// Mock appointments data - in production, this would come from a database
let mockAppointments: Appointment[] = [
  {
    appointmentId: 'appt-001',
    userId: 'user-001',
    providerId: 'prov-001',
    dateTime: new Date('2024-09-15T10:00:00'),
    status: 'confirmed',
    estimatedCost: 150,
    notes: 'Annual physical examination'
  },
  {
    appointmentId: 'appt-002',
    userId: 'user-001',
    providerId: 'prov-003',
    dateTime: new Date('2024-09-20T14:30:00'),
    status: 'scheduled',
    estimatedCost: 200,
    notes: 'Dermatology consultation'
  }
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId') || 'user-001'; // Mock user ID
    const status = searchParams.get('status');
    const providerId = searchParams.get('providerId');

    let filteredAppointments = mockAppointments.filter(
      appointment => appointment.userId === userId
    );

    // Filter by status if provided
    if (status && status !== 'all') {
      filteredAppointments = filteredAppointments.filter(
        appointment => appointment.status === status
      );
    }

    // Filter by provider if provided
    if (providerId) {
      filteredAppointments = filteredAppointments.filter(
        appointment => appointment.providerId === providerId
      );
    }

    // Sort by date (upcoming first)
    filteredAppointments.sort((a, b) => 
      new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime()
    );

    return NextResponse.json({
      success: true,
      data: filteredAppointments,
      message: `Found ${filteredAppointments.length} appointments`
    });

  } catch (error) {
    console.error('Appointments fetch error:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to fetch appointments',
        data: []
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { providerId, slotId, dateTime, notes, userId = 'user-001' } = await request.json();

    if (!providerId || !slotId || !dateTime) {
      return NextResponse.json(
        { error: 'Provider ID, slot ID, and date/time are required' },
        { status: 400 }
      );
    }

    // Generate new appointment ID
    const appointmentId = `appt-${Date.now()}`;

    // Create new appointment
    const newAppointment: Appointment = {
      appointmentId,
      userId,
      providerId,
      dateTime: new Date(dateTime),
      status: 'scheduled',
      estimatedCost: Math.floor(Math.random() * 300) + 100, // Mock cost between $100-$400
      notes: notes || 'Booked via HealthNav'
    };

    // Add to mock database
    mockAppointments.push(newAppointment);

    // In a real app, you would also:
    // 1. Mark the time slot as unavailable
    // 2. Send confirmation emails/notifications
    // 3. Update provider's calendar
    // 4. Calculate actual estimated cost based on procedure and insurance

    return NextResponse.json({
      success: true,
      data: newAppointment,
      message: 'Appointment booked successfully'
    });

  } catch (error) {
    console.error('Appointment booking error:', error);
    return NextResponse.json(
      { error: 'Failed to book appointment' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { appointmentId, status, notes } = await request.json();

    if (!appointmentId) {
      return NextResponse.json(
        { error: 'Appointment ID is required' },
        { status: 400 }
      );
    }

    const appointmentIndex = mockAppointments.findIndex(
      appointment => appointment.appointmentId === appointmentId
    );

    if (appointmentIndex === -1) {
      return NextResponse.json(
        { error: 'Appointment not found' },
        { status: 404 }
      );
    }

    // Update appointment
    if (status) {
      mockAppointments[appointmentIndex].status = status as 'scheduled' | 'confirmed' | 'cancelled' | 'completed';
    }
    if (notes) {
      mockAppointments[appointmentIndex].notes = notes;
    }

    return NextResponse.json({
      success: true,
      data: mockAppointments[appointmentIndex],
      message: 'Appointment updated successfully'
    });

  } catch (error) {
    console.error('Appointment update error:', error);
    return NextResponse.json(
      { error: 'Failed to update appointment' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const appointmentId = searchParams.get('appointmentId');

    if (!appointmentId) {
      return NextResponse.json(
        { error: 'Appointment ID is required' },
        { status: 400 }
      );
    }

    const appointmentIndex = mockAppointments.findIndex(
      appointment => appointment.appointmentId === appointmentId
    );

    if (appointmentIndex === -1) {
      return NextResponse.json(
        { error: 'Appointment not found' },
        { status: 404 }
      );
    }

    // Remove appointment (or mark as cancelled)
    const cancelledAppointment = mockAppointments[appointmentIndex];
    cancelledAppointment.status = 'cancelled';

    return NextResponse.json({
      success: true,
      data: cancelledAppointment,
      message: 'Appointment cancelled successfully'
    });

  } catch (error) {
    console.error('Appointment cancellation error:', error);
    return NextResponse.json(
      { error: 'Failed to cancel appointment' },
      { status: 500 }
    );
  }
}
