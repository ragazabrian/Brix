// Brix Platform - Native iOS Dynamic Island & Lock Screen Live Activity (ActivityKit / WidgetKit)
// Mirrors BrixLiveIsland.jsx 1:1 for iOS App Store builds (iOS 16.2+)
// Copyright (c) 2026 Brian Jess Ragaza. All Rights Reserved.

import ActivityKit
import SwiftUI
import WidgetKit

struct BrixDeliveryAttributes: ActivityAttributes {
    public struct ContentState: Codable, Hashable {
        var statusLabel: String
        var etaMinutes: Int
        var progress: Double
        var gateOtp: String
        var campusCode: String
    }

    var shipmentTitle: String
    var carrier: String
}

@available(iOS 16.2, *)
struct BrixDeliveryLiveActivityWidget: Widget {
    var body: some WidgetConfiguration {
        ActivityConfiguration(for: BrixDeliveryAttributes.self) { context in
            // Lock Screen / Notification Center Live Activity Banner
            VStack(alignment: .leading, spacing: 10) {
                HStack {
                    Image(systemName: "box.truck.fill")
                        .foregroundStyle(.green)
                    Text(context.attributes.shipmentTitle)
                        .font(.subheadline.weight(.medium))
                    Spacer()
                    Text("\(context.state.etaMinutes)m")
                        .font(.subheadline.monospacedDigit())
                        .foregroundStyle(.green)
                }
                ProgressView(value: context.state.progress)
                    .tint(.blue)
                HStack {
                    Text("\(context.state.campusCode) · \(context.state.statusLabel)")
                        .font(.caption)
                        .foregroundStyle(.secondary)
                    Spacer()
                    Text("OTP \(context.state.gateOtp)")
                        .font(.caption.monospacedDigit())
                }
            }
            .padding(16)
            .activityBackgroundTint(.black)
            .activitySystemActionForegroundColor(.white)
        } dynamicIsland: { context in
            DynamicIsland {
                DynamicIslandExpandedRegion(.leading) {
                    Label(context.state.campusCode, systemImage: "box.truck.fill")
                        .font(.caption.weight(.medium))
                        .foregroundStyle(.green)
                }
                DynamicIslandExpandedRegion(.trailing) {
                    Text("\(context.state.etaMinutes) min")
                        .font(.caption.monospacedDigit())
                        .foregroundStyle(.green)
                }
                DynamicIslandExpandedRegion(.bottom) {
                    VStack(alignment: .leading, spacing: 6) {
                        Text(context.attributes.shipmentTitle)
                            .font(.caption.weight(.medium))
                        ProgressView(value: context.state.progress)
                            .tint(.blue)
                        Text("Gate OTP: \(context.state.gateOtp) · \(context.attributes.carrier)")
                            .font(.caption2)
                            .foregroundStyle(.secondary)
                    }
                }
            } compactLeading: {
                Image(systemName: "box.truck.fill")
                    .foregroundStyle(.green)
            } compactTrailing: {
                Text("\(context.state.etaMinutes)m")
                    .font(.caption2.monospacedDigit())
                    .foregroundStyle(.green)
            } minimal: {
                Image(systemName: "box.truck.fill")
                    .foregroundStyle(.green)
            }
        }
    }
}
