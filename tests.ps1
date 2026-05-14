# ─────────────────────────────────────────────────────────────
# Nistula API Test Suite — PowerShell
# ─────────────────────────────────────────────────────────────

$BaseUrl = "http://localhost:3000/webhook/message"

function Run-Test {
    param(
        [string]$Title,
        [string]$Message,
        [string]$GuestName = "Rahul Sharma",
        [string]$BookingRef = "NIS-2024-0891",
        [string]$Source = "whatsapp"
    )

    Write-Host "`n>>> TESTING: $Title" -ForegroundColor Yellow
    Write-Host "Message: '$Message'" -ForegroundColor Gray

    $Payload = @{
        source      = $Source
        guest_name  = $GuestName
        message     = $Message
        timestamp   = (Get-Date -Format "yyyy-MM-ddTHH:mm:ssZ")
        booking_ref = $BookingRef
        property_id = "villa-b1"
    }

    try {
        $Response = Invoke-RestMethod -Uri $BaseUrl -Method Post -ContentType "application/json" -Body (ConvertTo-Json $Payload)
        
        Write-Host "----------------------------------------------------" -ForegroundColor DarkGray
        Write-Host "QUERY TYPE: " -NoNewline; Write-Host $Response.query_type -ForegroundColor Cyan
        Write-Host "CONFIDENCE: " -NoNewline; Write-Host $Response.confidence_score -ForegroundColor Cyan
        Write-Host "ACTION    : " -NoNewline; Write-Host $Response.action -ForegroundColor Cyan
        Write-Host "----------------------------------------------------" -ForegroundColor DarkGray
        Write-Host "DRAFTED REPLY:" -ForegroundColor Green
        Write-Host $Response.drafted_reply
        Write-Host "----------------------------------------------------" -ForegroundColor DarkGray
    } catch {
        Write-Host "ERROR: $($_.Exception.Message)" -ForegroundColor Red
        if ($_.Exception.Response) {
            $Reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
            Write-Host $Reader.ReadToEnd() -ForegroundColor Red
        }
    }
}

# 1. Availability (Pre-sales)
Run-Test -Title "Availability Check" -Message "Hi, is the villa available from April 20 to 24?"

# 2. Pricing (Pre-sales)
Run-Test -Title "Pricing Inquiry" -Message "What is the cost per night for 4 people?"

# 3. WiFi (Post-sales)
Run-Test -Title "WiFi Password" -Message "Can you please share the WiFi password?"

# 4. Special Request
Run-Test -Title "Chef Request" -Message "We'd like to book a chef for breakfast on April 21st."

# 5. Complaint
Run-Test -Title "Maintenance Issue" -Message "The AC in the master bedroom isn't cooling properly."

# 6. General Enquiry
Run-Test -Title "General Greeting" -Message "Hello, just wanted to say hi!"
