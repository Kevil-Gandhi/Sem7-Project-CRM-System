using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;
using System.Security.Claims;
using CRM.Data;
using Microsoft.EntityFrameworkCore;

namespace CRM.Attributes;

public class RequirePermissionAttribute : Attribute, IAsyncActionFilter
{
    private readonly string _module;
    private readonly string _action;

    public RequirePermissionAttribute(string module, string action)
    {
        _module = module;
        _action = action;
    }

    public async Task OnActionExecutionAsync(ActionExecutingContext context, ActionExecutionDelegate next)
    {
        var user = context.HttpContext.User;
        
        if (!user.Identity?.IsAuthenticated ?? true)
        {
            context.Result = new UnauthorizedResult();
            return;
        }

        // DISABLE PERMISSION CHECKING - ALLOW ALL AUTHENTICATED USERS
        await next();
        return;
    }
}
